from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from app.database import get_session
from app.models import MedicionCorporal, Usuario
from app.schemas import MedicionInput
from app.deps import get_current_user

router = APIRouter()


@router.post("")
def crear(data: MedicionInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    m = MedicionCorporal(usuario_id=current.id, **data.model_dump())
    session.add(m)
    session.commit()
    session.refresh(m)
    return m


@router.get("")
def listar(current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    q = select(MedicionCorporal).where(MedicionCorporal.usuario_id == current.id).order_by(MedicionCorporal.fecha.desc())
    return session.exec(q).all()
