import { api } from './client';
import { Usuario } from './types';

export type PerfilUpdateInput = {
  peso_kg?: number | null;
  altura_cm?: number | null;
  fecha_nacimiento?: string | null;
  sexo?: string | null;
};

export async function actualizarPerfil(data: PerfilUpdateInput): Promise<Usuario> {
  return api.put<Usuario>('/auth/me', data);
}
