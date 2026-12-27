import { getDb } from './client';
import { RegistroSerie, RecordEjercicio } from '../types';

export type RegistroInput = {
  usuarioId: number;
  ejercicio_id: number;
  fecha: string;
  peso_kg: number;
  repeticiones: number;
  series: number;
  notas?: string | null;
};

export async function crearRegistro(data: RegistroInput): Promise<RegistroSerie> {
  const db = await getDb();
  const res = await db.runAsync(
    'INSERT INTO registro_serie (usuario_id, ejercicio_id, fecha, peso_kg, repeticiones, series, notas) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [data.usuarioId, data.ejercicio_id, data.fecha, data.peso_kg, data.repeticiones, data.series, data.notas ?? null]
  );
  const row = await db.getFirstAsync<any>('SELECT * FROM registro_serie WHERE id = ?', [res.lastInsertRowId]);
  return rowToRegistro(row);
}

export async function listarRegistros(usuarioId: number, ejercicioId?: number): Promise<RegistroSerie[]> {
  const db = await getDb();
  let sql = 'SELECT * FROM registro_serie WHERE usuario_id = ?';
  const params: any[] = [usuarioId];
  if (ejercicioId) {
    sql += ' AND ejercicio_id = ?';
    params.push(ejercicioId);
  }
  sql += ' ORDER BY fecha DESC, id DESC';
  const rows = await db.getAllAsync<any>(sql, params);
  return rows.map(rowToRegistro);
}

export async function getRecord(usuarioId: number, ejercicioId: number): Promise<RecordEjercicio> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ max_kg: number | null }>(
    'SELECT MAX(peso_kg) as max_kg FROM registro_serie WHERE usuario_id = ? AND ejercicio_id = ?',
    [usuarioId, ejercicioId]
  );
  return { ejercicio_id: ejercicioId, record_kg: row?.max_kg ?? null };
}

function rowToRegistro(r: any): RegistroSerie {
  return {
    id: r.id,
    usuario_id: r.usuario_id,
    ejercicio_id: r.ejercicio_id,
    fecha: r.fecha,
    peso_kg: r.peso_kg,
    repeticiones: r.repeticiones,
    series: r.series,
    notas: r.notas,
  };
}
