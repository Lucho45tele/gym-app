import { api } from './client';
import { Ejercicio } from './types';

let cache: Ejercicio[] | null = null;

export async function getCatalogo(): Promise<Ejercicio[]> {
  if (cache) return cache;
  cache = await api.get<Ejercicio[]>('/ejercicios', false);
  return cache;
}

export function clearCatalogoCache() {
  cache = null;
}
