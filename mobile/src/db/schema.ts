/** Sentencias SQL para crear todas las tablas */
export const SCHEMA_STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS usuario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    fecha_registro TEXT NOT NULL,
    peso_kg REAL,
    altura_cm REAL,
    fecha_nacimiento TEXT,
    sexo TEXT
  );`,
  `CREATE TABLE IF NOT EXISTS ejercicio (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    grupo_muscular TEXT NOT NULL,
    descripcion_tecnica TEXT NOT NULL,
    indicador_correcto TEXT NOT NULL,
    imagen_url TEXT
  );`,
  `CREATE TABLE IF NOT EXISTS rutina (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    nombre TEXT NOT NULL,
    fecha_creacion TEXT NOT NULL,
    activa INTEGER NOT NULL DEFAULT 1
  );`,
  `CREATE TABLE IF NOT EXISTS rutina_dia (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rutina_id INTEGER NOT NULL,
    numero_dia INTEGER NOT NULL,
    nombre TEXT
  );`,
  `CREATE TABLE IF NOT EXISTS rutina_ejercicio (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rutina_dia_id INTEGER NOT NULL,
    ejercicio_id INTEGER NOT NULL,
    orden INTEGER NOT NULL,
    series_objetivo INTEGER,
    repeticiones_objetivo INTEGER
  );`,
  `CREATE TABLE IF NOT EXISTS registro_serie (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    ejercicio_id INTEGER NOT NULL,
    fecha TEXT NOT NULL,
    peso_kg REAL NOT NULL,
    repeticiones INTEGER NOT NULL,
    series INTEGER NOT NULL,
    notas TEXT
  );`,
  `CREATE TABLE IF NOT EXISTS medicion_corporal (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    fecha TEXT NOT NULL,
    peso_kg REAL,
    brazo_cm REAL,
    torso_cm REAL,
    cintura_cm REAL,
    pierna_cm REAL
  );`,
  `CREATE TABLE IF NOT EXISTS asistencia (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    fecha TEXT NOT NULL,
    asistio INTEGER NOT NULL DEFAULT 1,
    UNIQUE(usuario_id, fecha)
  );`,
];
