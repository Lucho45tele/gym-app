import { getDb } from './client';

export type Asistencia = {
  id: number;
  usuario_id: number;
  fecha: string;
  asistio: boolean;
};

export async function listarAsistencia(usuarioId: number, mes: string): Promise<Asistencia[]> {
  const db = await getDb();
  const inicio = `${mes}-01`;
  const [y, m] = mes.split('-').map(Number);
  const fin = m === 12
    ? `${y + 1}-01-01`
    : `${y}-${String(m + 1).padStart(2, '0')}-01`;
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM asistencia WHERE usuario_id = ? AND fecha >= ? AND fecha < ? ORDER BY fecha',
    [usuarioId, inicio, fin]
  );
  return rows.map((r) => ({
    id: r.id,
    usuario_id: r.usuario_id,
    fecha: r.fecha,
    asistio: Boolean(r.asistio),
  }));
}

export async function marcarAsistencia(usuarioId: number, fecha: string, asistio: boolean): Promise<Asistencia> {
  const db = await getDb();
  const existing = await db.getFirstAsync<any>(
    'SELECT * FROM asistencia WHERE usuario_id = ? AND fecha = ?',
    [usuarioId, fecha]
  );
  if (existing) {
    await db.runAsync('UPDATE asistencia SET asistio = ? WHERE id = ?', [asistio ? 1 : 0, existing.id]);
    return { ...existing, asistio };
  }
  const res = await db.runAsync(
    'INSERT INTO asistencia (usuario_id, fecha, asistio) VALUES (?, ?, ?)',
    [usuarioId, fecha, asistio ? 1 : 0]
  );
  return { id: Number(res.lastInsertRowId), usuario_id: usuarioId, fecha, asistio };
}
