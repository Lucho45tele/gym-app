from datetime import date
from typing import Optional
from sqlmodel import SQLModel


class RegisterInput(SQLModel):
    username: str
    password: str


class LoginInput(SQLModel):
    username: str
    password: str


class ProfileUpdateInput(SQLModel):
    peso_kg: Optional[float] = None
    altura_cm: Optional[float] = None
    fecha_nacimiento: Optional[date] = None
    sexo: Optional[str] = None


class RutinaEjercicioInput(SQLModel):
    ejercicio_id: int
    orden: int
    series_objetivo: Optional[int] = None
    repeticiones_objetivo: Optional[int] = None


class RutinaEjercicioObjetivosInput(SQLModel):
    series_objetivo: Optional[int] = None
    repeticiones_objetivo: Optional[int] = None


class RutinaDiaInput(SQLModel):
    numero_dia: int
    nombre: Optional[str] = None
    ejercicios: list[RutinaEjercicioInput] = []


class RutinaInput(SQLModel):
    nombre: str
    activa: bool = True
    dias: list[RutinaDiaInput] = []


class RegistroSerieInput(SQLModel):
    ejercicio_id: int
    fecha: date
    peso_kg: float
    repeticiones: int
    series: int
    notas: Optional[str] = None


class MedicionInput(SQLModel):
    fecha: date
    peso_kg: Optional[float] = None
    brazo_cm: Optional[float] = None
    torso_cm: Optional[float] = None
    cintura_cm: Optional[float] = None
    pierna_cm: Optional[float] = None


class AsistenciaInput(SQLModel):
    fecha: date
    asistio: bool = True
