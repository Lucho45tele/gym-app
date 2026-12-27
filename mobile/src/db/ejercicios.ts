import { getDb } from './client';
import { Ejercicio } from '../types';

export async function listarEjercicios(): Promise<Ejercicio[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<any>('SELECT * FROM ejercicio ORDER BY id');
  return rows.map((r) => ({
    id: r.id,
    nombre: r.nombre,
    grupo_muscular: r.grupo_muscular,
    descripcion_tecnica: r.descripcion_tecnica,
    indicador_correcto: r.indicador_correcto,
    imagen_url: r.imagen_url,
  }));
}

let cache: Ejercicio[] | null = null;

export async function getCatalogo(): Promise<Ejercicio[]> {
  if (cache) return cache;
  cache = await listarEjercicios();
  return cache;
}

export function clearCatalogoCache(): void {
  cache = null;
}
