import { api } from './client';
import { Rutina } from './types';

export async function listarRutinas(): Promise<Rutina[]> {
  return api.get<Rutina[]>('/rutinas');
}

export async function obtenerRutina(id: number): Promise<Rutina> {
  return api.get<Rutina>(`/rutinas/${id}`);
}

export async function crearRutina(nombre: string): Promise<Rutina> {
  return api.post<Rutina>('/rutinas', { nombre, activa: true, dias: [] });
}

export async function eliminarRutina(id: number): Promise<void> {
  await api.delete(`/rutinas/${id}`);
}

export async function agregarDia(
  rutinaId: number,
  numeroDia: number,
  nombre?: string,
): Promise<Rutina> {
  return api.post<Rutina>(`/rutinas/${rutinaId}/dias`, {
    numero_dia: numeroDia,
    nombre: nombre ?? null,
    ejercicios: [],
  });
}

export async function eliminarDia(rutinaId: number, diaId: number): Promise<Rutina> {
  return api.delete<Rutina>(`/rutinas/${rutinaId}/dias/${diaId}`);
}

export async function agregarEjercicio(
  rutinaId: number,
  diaId: number,
  ejercicioId: number,
  orden: number,
): Promise<Rutina> {
  return api.post<Rutina>(`/rutinas/${rutinaId}/dias/${diaId}/ejercicios`, {
    ejercicio_id: ejercicioId,
    orden,
    series_objetivo: null,
    repeticiones_objetivo: null,
  });
}

export async function actualizarObjetivosEjercicio(
  rutinaId: number,
  diaId: number,
  reId: number,
  seriesObjetivo: number | null,
  repeticionesObjetivo: number | null,
): Promise<Rutina> {
  return api.put<Rutina>(
    `/rutinas/${rutinaId}/dias/${diaId}/ejercicios/${reId}`,
    {
      series_objetivo: seriesObjetivo,
      repeticiones_objetivo: repeticionesObjetivo,
    },
  );
}

export async function eliminarEjercicio(
  rutinaId: number,
  diaId: number,
  reId: number,
): Promise<Rutina> {
  return api.delete<Rutina>(`/rutinas/${rutinaId}/dias/${diaId}/ejercicios/${reId}`);
}
