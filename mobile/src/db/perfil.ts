import { getDb } from './client';
import { Usuario } from '../types';

export type PerfilUpdate = {
  peso_kg?: number | null;
  altura_cm?: number | null;
  fecha_nacimiento?: string | null;
  sexo?: string | null;
};

export async function actualizarPerfil(usuarioId: number, data: PerfilUpdate): Promise<Usuario> {
  const db = await getDb();
  const fields: string[] = [];
  const values: any[] = [];
  if (data.peso_kg !== undefined) { fields.push('peso_kg = ?'); values.push(data.peso_kg); }
  if (data.altura_cm !== undefined) { fields.push('altura_cm = ?'); values.push(data.altura_cm); }
  if (data.fecha_nacimiento !== undefined) { fields.push('fecha_nacimiento = ?'); values.push(data.fecha_nacimiento); }
  if (data.sexo !== undefined) { fields.push('sexo = ?'); values.push(data.sexo); }
  if (fields.length > 0) {
    values.push(usuarioId);
    await db.runAsync(`UPDATE usuario SET ${fields.join(', ')} WHERE id = ?`, values);
  }
  const row = await db.getFirstAsync<any>('SELECT * FROM usuario WHERE id = ?', [usuarioId]);
  return rowToUsuario(row);
}

export function rowToUsuario(r: any): Usuario {
  return {
    id: r.id,
    username: r.username,
    fecha_registro: r.fecha_registro,
    peso_kg: r.peso_kg,
    altura_cm: r.altura_cm,
    fecha_nacimiento: r.fecha_nacimiento,
    sexo: r.sexo,
  };
}
