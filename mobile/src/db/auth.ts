import { getDb } from './client';
import { Usuario } from '../types';
import { rowToUsuario } from './perfil';

// Nota: password en texto plano. Es una app local single-user; el "login" es
// solo una barrera para que nadie más use el móvil. No es seguridad real.

export async function registerLocal(username: string, password: string): Promise<Usuario> {
  const db = await getDb();
  const existing = await db.getFirstAsync<any>(
    'SELECT id FROM usuario WHERE username = ?',
    [username]
  );
  if (existing) throw new Error('Ese username ya existe');
  const now = new Date().toISOString();
  const res = await db.runAsync(
    'INSERT INTO usuario (username, password_hash, fecha_registro) VALUES (?, ?, ?)',
    [username, password, now]
  );
  const row = await db.getFirstAsync<any>('SELECT * FROM usuario WHERE id = ?', [res.lastInsertRowId]);
  return rowToUsuario(row);
}

export async function loginLocal(username: string, password: string): Promise<Usuario> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>(
    'SELECT * FROM usuario WHERE username = ?',
    [username]
  );
  if (!row || row.password_hash !== password) {
    throw new Error('Credenciales incorrectas');
  }
  return rowToUsuario(row);
}

export async function getUserByIdLocal(id: number): Promise<Usuario | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>('SELECT * FROM usuario WHERE id = ?', [id]);
  return row ? rowToUsuario(row) : null;
}
