from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from app.database import get_session
from app.models import Ejercicio

router = APIRouter()


@router.get("")
def list_ejercicios(grupo_muscular: Optional[str] = None, session: Session = Depends(get_session)):
    q = select(Ejercicio)
    if grupo_muscular:
        q = q.where(Ejercicio.grupo_muscular == grupo_muscular)
    return session.exec(q).all()


@router.get("/{ejercicio_id}")
def get_ejercicio(ejercicio_id: int, session: Session = Depends(get_session)):
    ej = session.get(Ejercicio, ejercicio_id)
    if not ej:
        raise HTTPException(status_code=404, detail="Ejercicio no encontrado")
    return ej
