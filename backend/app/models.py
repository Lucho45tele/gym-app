from datetime import datetime, date, timezone
from typing import Optional
from sqlmodel import SQLModel, Field, Relationship


class Usuario(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    password_hash: str
    fecha_registro: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    peso_kg: Optional[float] = None
    altura_cm: Optional[float] = None
    fecha_nacimiento: Optional[date] = None
    sexo: Optional[str] = None


class Ejercicio(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str
    grupo_muscular: str = Field(index=True)
    descripcion_tecnica: str
    indicador_correcto: str
    imagen_url: Optional[str] = None


class Rutina(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuario.id", index=True)
    nombre: str
    fecha_creacion: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    activa: bool = True
    dias: list["RutinaDia"] = Relationship(
        back_populates="rutina",
        sa_relationship_kwargs={"cascade": "all, delete-orphan"},
    )


class RutinaDia(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    rutina_id: int = Field(foreign_key="rutina.id", index=True)
    numero_dia: int
    nombre: Optional[str] = None
    rutina: Optional[Rutina] = Relationship(back_populates="dias")
    ejercicios: list["RutinaEjercicio"] = Relationship(
        back_populates="dia",
        sa_relationship_kwargs={"cascade": "all, delete-orphan"},
    )


class RutinaEjercicio(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    rutina_dia_id: int = Field(foreign_key="rutinadia.id", index=True)
    ejercicio_id: int = Field(foreign_key="ejercicio.id")
    orden: int
    series_objetivo: Optional[int] = None
    repeticiones_objetivo: Optional[int] = None
    dia: Optional[RutinaDia] = Relationship(back_populates="ejercicios")


class RegistroSerie(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuario.id", index=True)
    ejercicio_id: int = Field(foreign_key="ejercicio.id", index=True)
    fecha: date = Field(index=True)
    peso_kg: float
    repeticiones: int
    series: int
    notas: Optional[str] = None


class MedicionCorporal(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuario.id", index=True)
    fecha: date = Field(index=True)
    peso_kg: Optional[float] = None
    brazo_cm: Optional[float] = None
    torso_cm: Optional[float] = None
    cintura_cm: Optional[float] = None
    pierna_cm: Optional[float] = None


class Asistencia(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuario.id", index=True)
    fecha: date = Field(index=True)
    asistio: bool = True
