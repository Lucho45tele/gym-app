import { api } from './client';
import { MedicionCorporal } from './types';

export type MedicionInput = {
  fecha: string;
  peso_kg?: number | null;
  brazo_cm?: number | null;
  torso_cm?: number | null;
  cintura_cm?: number | null;
  pierna_cm?: number | null;
};

export async function listarMediciones(): Promise<MedicionCorporal[]> {
  return api.get<MedicionCorporal[]>('/mediciones');
}

export async function crearMedicion(data: MedicionInput): Promise<MedicionCorporal> {
  return api.post<MedicionCorporal>('/mediciones', data);
}
