import { getDb } from './client';
import { Rutina, RutinaDia, RutinaEjercicio } from '../types';

async function buildRutina(row: any): Promise<Rutina> {
  const db = await getDb();
  const diaRows = await db.getAllAsync<any>(
    'SELECT * FROM rutina_dia WHERE rutina_id = ? ORDER BY numero_dia',
    [row.id]
  );
  const dias: RutinaDia[] = [];
  for (const d of diaRows) {
    const ejRows = await db.getAllAsync<any>(
      'SELECT * FROM rutina_ejercicio WHERE rutina_dia_id = ? ORDER BY orden',
      [d.id]
    );
    const ejercicios: RutinaEjercicio[] = ejRows.map((e) => ({
      id: e.id,
      ejercicio_id: e.ejercicio_id,
      orden: e.orden,
      series_objetivo: e.series_objetivo,
      repeticiones_objetivo: e.repeticiones_objetivo,
    }));
    dias.push({
      id: d.id,
      numero_dia: d.numero_dia,
      nombre: d.nombre,
      ejercicios,
    });
  }
  return {
    id: row.id,
    nombre: row.nombre,
    activa: Boolean(row.activa),
    fecha_creacion: row.fecha_creacion,
    dias,
  };
}

export async function listarRutinas(usuarioId: number): Promise<Rutina[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<any>('SELECT * FROM rutina WHERE usuario_id = ? ORDER BY id DESC', [usuarioId]);
  const result: Rutina[] = [];
  for (const r of rows) {
    result.push(await buildRutina(r));
  }
  return result;
}

export async function obtenerRutina(id: number): Promise<Rutina> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>('SELECT * FROM rutina WHERE id = ?', [id]);
  if (!row) throw new Error('Rutina no encontrada');
  return await buildRutina(row);
}

export async function crearRutina(usuarioId: number, nombre: string): Promise<Rutina> {
  const db = await getDb();
  const now = new Date().toISOString();
  const res = await db.runAsync(
    'INSERT INTO rutina (usuario_id, nombre, fecha_creacion, activa) VALUES (?, ?, ?, 1)',
    [usuarioId, nombre, now]
  );
  return await obtenerRutina(Number(res.lastInsertRowId));
}

export async function eliminarRutina(id: number): Promise<void> {
  const db = await getDb();
  const dias = await db.getAllAsync<any>('SELECT id FROM rutina_dia WHERE rutina_id = ?', [id]);
  for (const d of dias) {
    await db.runAsync('DELETE FROM rutina_ejercicio WHERE rutina_dia_id = ?', [d.id]);
  }
  await db.runAsync('DELETE FROM rutina_dia WHERE rutina_id = ?', [id]);
  await db.runAsync('DELETE FROM rutina WHERE id = ?', [id]);
}

export async function agregarDia(rutinaId: number, numeroDia: number, nombre?: string): Promise<Rutina> {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO rutina_dia (rutina_id, numero_dia, nombre) VALUES (?, ?, ?)',
    [rutinaId, numeroDia, nombre ?? null]
  );
  return await obtenerRutina(rutinaId);
}

export async function eliminarDia(rutinaId: number, diaId: number): Promise<Rutina> {
  const db = await getDb();
  await db.runAsync('DELETE FROM rutina_ejercicio WHERE rutina_dia_id = ?', [diaId]);
  await db.runAsync('DELETE FROM rutina_dia WHERE id = ?', [diaId]);
  return await obtenerRutina(rutinaId);
}

export async function agregarEjercicio(
  rutinaId: number,
  diaId: number,
  ejercicioId: number,
  orden: number
): Promise<Rutina> {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO rutina_ejercicio (rutina_dia_id, ejercicio_id, orden, series_objetivo, repeticiones_objetivo) VALUES (?, ?, ?, NULL, NULL)',
    [diaId, ejercicioId, orden]
  );
  return await obtenerRutina(rutinaId);
}

export async function actualizarObjetivosEjercicio(
  rutinaId: number,
  diaId: number,
  reId: number,
  seriesObjetivo: number | null,
  repeticionesObjetivo: number | null
): Promise<Rutina> {
  const db = await getDb();
  await db.runAsync(
    'UPDATE rutina_ejercicio SET series_objetivo = ?, repeticiones_objetivo = ? WHERE id = ? AND rutina_dia_id = ?',
    [seriesObjetivo, repeticionesObjetivo, reId, diaId]
  );
  return await obtenerRutina(rutinaId);
}

export async function eliminarEjercicio(
  rutinaId: number,
  diaId: number,
  reId: number
): Promise<Rutina> {
  const db = await getDb();
  await db.runAsync('DELETE FROM rutina_ejercicio WHERE id = ? AND rutina_dia_id = ?', [reId, diaId]);
  return await obtenerRutina(rutinaId);
}
