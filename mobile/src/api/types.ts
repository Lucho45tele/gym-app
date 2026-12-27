export type Usuario = {
  id: number;
  username: string;
  fecha_registro: string;
  peso_kg: number | null;
  altura_cm: number | null;
  fecha_nacimiento: string | null;
  sexo: string | null;
};

export type Ejercicio = {
  id: number;
  nombre: string;
  grupo_muscular: string;
  descripcion_tecnica: string;
  indicador_correcto: string;
  imagen_url: string | null;
};

export type RutinaEjercicio = {
  id: number;
  ejercicio_id: number;
  orden: number;
  series_objetivo: number | null;
  repeticiones_objetivo: number | null;
};

export type RutinaDia = {
  id: number;
  numero_dia: number;
  nombre: string | null;
  ejercicios: RutinaEjercicio[];
};

export type Rutina = {
  id: number;
  nombre: string;
  activa: boolean;
  fecha_creacion: string;
  dias: RutinaDia[];
};

export type RegistroSerie = {
  id: number;
  usuario_id: number;
  ejercicio_id: number;
  fecha: string;
  peso_kg: number;
  repeticiones: number;
  series: number;
  notas: string | null;
};

export type RecordEjercicio = {
  ejercicio_id: number;
  record_kg: number | null;
};

export type MedicionCorporal = {
  id: number;
  usuario_id: number;
  fecha: string;
  peso_kg: number | null;
  brazo_cm: number | null;
  torso_cm: number | null;
  cintura_cm: number | null;
  pierna_cm: number | null;
};
