import { getDb } from './client';
import { MedicionCorporal } from '../types';

export type MedicionInput = {
  usuarioId: number;
  fecha: string;
  peso_kg?: number | null;
  brazo_cm?: number | null;
  torso_cm?: number | null;
  cintura_cm?: number | null;
  pierna_cm?: number | null;
};

export async function listarMediciones(usuarioId: number): Promise<MedicionCorporal[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM medicion_corporal WHERE usuario_id = ? ORDER BY fecha DESC, id DESC',
    [usuarioId]
  );
  return rows.map((r) => ({
    id: r.id,
    usuario_id: r.usuario_id,
    fecha: r.fecha,
    peso_kg: r.peso_kg,
    brazo_cm: r.brazo_cm,
    torso_cm: r.torso_cm,
    cintura_cm: r.cintura_cm,
    pierna_cm: r.pierna_cm,
  }));
}

export async function crearMedicion(data: MedicionInput): Promise<MedicionCorporal> {
  const db = await getDb();
  const res = await db.runAsync(
    'INSERT INTO medicion_corporal (usuario_id, fecha, peso_kg, brazo_cm, torso_cm, cintura_cm, pierna_cm) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [data.usuarioId, data.fecha, data.peso_kg ?? null, data.brazo_cm ?? null, data.torso_cm ?? null, data.cintura_cm ?? null, data.pierna_cm ?? null]
  );
  const row = await db.getFirstAsync<any>('SELECT * FROM medicion_corporal WHERE id = ?', [res.lastInsertRowId]);
  return {
    id: row.id,
    usuario_id: row.usuario_id,
    fecha: row.fecha,
    peso_kg: row.peso_kg,
    brazo_cm: row.brazo_cm,
    torso_cm: row.torso_cm,
    cintura_cm: row.cintura_cm,
    pierna_cm: row.pierna_cm,
  };
}
