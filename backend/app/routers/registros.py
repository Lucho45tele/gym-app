from typing import Optional
from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlmodel import Session, select
from app.database import get_session
from app.models import RegistroSerie, Usuario
from app.schemas import RegistroSerieInput
from app.deps import get_current_user

router = APIRouter()


@router.post("")
def crear(data: RegistroSerieInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    reg = RegistroSerie(usuario_id=current.id, **data.model_dump())
    session.add(reg)
    session.commit()
    session.refresh(reg)
    return reg


@router.get("")
def listar(
    ejercicio_id: Optional[int] = None,
    desde: Optional[date] = None,
    hasta: Optional[date] = None,
    current: Usuario = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    q = select(RegistroSerie).where(RegistroSerie.usuario_id == current.id)
    if ejercicio_id:
        q = q.where(RegistroSerie.ejercicio_id == ejercicio_id)
    if desde:
        q = q.where(RegistroSerie.fecha >= desde)
    if hasta:
        q = q.where(RegistroSerie.fecha <= hasta)
    q = q.order_by(RegistroSerie.fecha.desc())
    return session.exec(q).all()


@router.get("/{ejercicio_id}/record")
def record(ejercicio_id: int, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    max_kg = session.exec(
        select(func.max(RegistroSerie.peso_kg))
        .where(RegistroSerie.usuario_id == current.id)
        .where(RegistroSerie.ejercicio_id == ejercicio_id)
    ).first()
    return {"ejercicio_id": ejercicio_id, "record_kg": max_kg}
