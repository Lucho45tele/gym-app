import * as SQLite from 'expo-sqlite';
import { SCHEMA_STATEMENTS } from './schema';
import { EJERCICIOS_SEED } from './seed_ejercicios';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = init();
  }
  return dbPromise;
}

async function init(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync('gym.db');
  for (const stmt of SCHEMA_STATEMENTS) {
    await db.execAsync(stmt);
  }
  await seedEjerciciosIfEmpty(db);
  return db;
}

async function seedEjerciciosIfEmpty(db: SQLite.SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) as c FROM ejercicio');
  if (row && row.c > 0) return;
  for (const ej of EJERCICIOS_SEED) {
    await db.runAsync(
      'INSERT INTO ejercicio (nombre, grupo_muscular, descripcion_tecnica, indicador_correcto, imagen_url) VALUES (?, ?, ?, ?, ?)',
      [ej.nombre, ej.grupo_muscular, ej.descripcion_tecnica, ej.indicador_correcto, null]
    );
  }
}
