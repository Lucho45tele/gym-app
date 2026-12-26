from typing import Optional
from datetime import date
from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from app.database import get_session
from app.models import Asistencia, Usuario
from app.schemas import AsistenciaInput
from app.deps import get_current_user

router = APIRouter()


@router.post("")
def registrar(data: AsistenciaInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    existente = session.exec(
        select(Asistencia)
        .where(Asistencia.usuario_id == current.id)
        .where(Asistencia.fecha == data.fecha)
    ).first()
    if existente:
        existente.asistio = data.asistio
        session.add(existente)
        session.commit()
        session.refresh(existente)
        return existente
    a = Asistencia(usuario_id=current.id, fecha=data.fecha, asistio=data.asistio)
    session.add(a)
    session.commit()
    session.refresh(a)
    return a


@router.get("")
def listar(mes: Optional[str] = None, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    q = select(Asistencia).where(Asistencia.usuario_id == current.id)
    if mes:
        try:
            year, month = map(int, mes.split("-"))
        except ValueError:
            return []
        inicio = date(year, month, 1)
        fin = date(year + (month == 12), (month % 12) + 1, 1)
        q = q.where(Asistencia.fecha >= inicio).where(Asistencia.fecha < fin)
    q = q.order_by(Asistencia.fecha)
    return session.exec(q).all()
