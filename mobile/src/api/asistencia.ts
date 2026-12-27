import { api } from './client';

export type Asistencia = {
  id: number;
  usuario_id: number;
  fecha: string;
  asistio: boolean;
};

export async function listarAsistencia(mes: string): Promise<Asistencia[]> {
  return api.get<Asistencia[]>(`/asistencia?mes=${mes}`);
}

export async function marcarAsistencia(fecha: string, asistio: boolean): Promise<Asistencia> {
  return api.post<Asistencia>('/asistencia', { fecha, asistio });
}
