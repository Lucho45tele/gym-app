import { api } from './client';
import { RegistroSerie, RecordEjercicio } from './types';

export type RegistroInput = {
  ejercicio_id: number;
  fecha: string; // YYYY-MM-DD
  peso_kg: number;
  repeticiones: number;
  series: number;
  notas?: string | null;
};

export async function crearRegistro(data: RegistroInput): Promise<RegistroSerie> {
  return api.post<RegistroSerie>('/registros', data);
}

export async function listarRegistros(ejercicioId?: number): Promise<RegistroSerie[]> {
  const q = ejercicioId ? `?ejercicio_id=${ejercicioId}` : '';
  return api.get<RegistroSerie[]>(`/registros${q}`);
}

export async function getRecord(ejercicioId: number): Promise<RecordEjercicio> {
  return api.get<RecordEjercicio>(`/registros/${ejercicioId}/record`);
}
