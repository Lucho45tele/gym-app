from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from app.database import get_session
from app.models import Rutina, RutinaDia, RutinaEjercicio, Usuario
from app.schemas import (
    RutinaInput,
    RutinaDiaInput,
    RutinaEjercicioInput,
    RutinaEjercicioObjetivosInput,
)
from app.deps import get_current_user

router = APIRouter()


def _detalle(rutina: Rutina, session: Session) -> dict:
    dias_out = []
    for dia in sorted(rutina.dias, key=lambda d: d.numero_dia):
        ejs_out = []
        for re in sorted(dia.ejercicios, key=lambda e: e.orden):
            ejs_out.append({
                "id": re.id,
                "ejercicio_id": re.ejercicio_id,
                "orden": re.orden,
                "series_objetivo": re.series_objetivo,
                "repeticiones_objetivo": re.repeticiones_objetivo,
            })
        dias_out.append({
            "id": dia.id,
            "numero_dia": dia.numero_dia,
            "nombre": dia.nombre,
            "ejercicios": ejs_out,
        })
    return {
        "id": rutina.id,
        "nombre": rutina.nombre,
        "activa": rutina.activa,
        "fecha_creacion": rutina.fecha_creacion,
        "dias": dias_out,
    }


def _cargar_dias(rutina: Rutina, dias_input: list[RutinaDiaInput], session: Session):
    for dia in dias_input:
        db_dia = RutinaDia(rutina_id=rutina.id, numero_dia=dia.numero_dia, nombre=dia.nombre)
        session.add(db_dia)
        session.commit()
        session.refresh(db_dia)
        for ej in dia.ejercicios:
            session.add(RutinaEjercicio(
                rutina_dia_id=db_dia.id,
                ejercicio_id=ej.ejercicio_id,
                orden=ej.orden,
                series_objetivo=ej.series_objetivo,
                repeticiones_objetivo=ej.repeticiones_objetivo,
            ))
    session.commit()


def _get_propia(rutina_id: int, user: Usuario, session: Session) -> Rutina:
    rutina = session.get(Rutina, rutina_id)
    if not rutina or rutina.usuario_id != user.id:
        raise HTTPException(status_code=404, detail="Rutina no encontrada")
    return rutina


@router.get("")
def listar(current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutinas = session.exec(select(Rutina).where(Rutina.usuario_id == current.id)).all()
    return [_detalle(r, session) for r in rutinas]


@router.post("")
def crear(data: RutinaInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = Rutina(usuario_id=current.id, nombre=data.nombre, activa=data.activa)
    session.add(rutina)
    session.commit()
    session.refresh(rutina)
    _cargar_dias(rutina, data.dias, session)
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.get("/{rutina_id}")
def obtener(rutina_id: int, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    return _detalle(_get_propia(rutina_id, current, session), session)


@router.put("/{rutina_id}")
def actualizar(rutina_id: int, data: RutinaInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    rutina.nombre = data.nombre
    rutina.activa = data.activa
    for dia in list(rutina.dias):
        session.delete(dia)
    session.commit()
    session.refresh(rutina)
    _cargar_dias(rutina, data.dias, session)
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.delete("/{rutina_id}")
def borrar(rutina_id: int, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    session.delete(rutina)
    session.commit()
    return {"ok": True}


@router.post("/{rutina_id}/dias")
def agregar_dia(rutina_id: int, dia: RutinaDiaInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    db_dia = RutinaDia(rutina_id=rutina.id, numero_dia=dia.numero_dia, nombre=dia.nombre)
    session.add(db_dia)
    session.commit()
    session.refresh(db_dia)
    for ej in dia.ejercicios:
        session.add(RutinaEjercicio(
            rutina_dia_id=db_dia.id,
            ejercicio_id=ej.ejercicio_id,
            orden=ej.orden,
            series_objetivo=ej.series_objetivo,
            repeticiones_objetivo=ej.repeticiones_objetivo,
        ))
    session.commit()
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.delete("/{rutina_id}/dias/{dia_id}")
def borrar_dia(rutina_id: int, dia_id: int, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    dia = session.get(RutinaDia, dia_id)
    if not dia or dia.rutina_id != rutina.id:
        raise HTTPException(status_code=404, detail="Día no encontrado")
    session.delete(dia)
    session.commit()
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.post("/{rutina_id}/dias/{dia_id}/ejercicios")
def agregar_ejercicio(rutina_id: int, dia_id: int, ej: RutinaEjercicioInput, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    dia = session.get(RutinaDia, dia_id)
    if not dia or dia.rutina_id != rutina.id:
        raise HTTPException(status_code=404, detail="Día no encontrado")
    session.add(RutinaEjercicio(
        rutina_dia_id=dia.id,
        ejercicio_id=ej.ejercicio_id,
        orden=ej.orden,
        series_objetivo=ej.series_objetivo,
        repeticiones_objetivo=ej.repeticiones_objetivo,
    ))
    session.commit()
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.put("/{rutina_id}/dias/{dia_id}/ejercicios/{re_id}")
def actualizar_ejercicio(
    rutina_id: int,
    dia_id: int,
    re_id: int,
    data: RutinaEjercicioObjetivosInput,
    current: Usuario = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    rutina = _get_propia(rutina_id, current, session)
    dia = session.get(RutinaDia, dia_id)
    if not dia or dia.rutina_id != rutina.id:
        raise HTTPException(status_code=404, detail="Día no encontrado")
    re = session.get(RutinaEjercicio, re_id)
    if not re or re.rutina_dia_id != dia.id:
        raise HTTPException(status_code=404, detail="Ejercicio del día no encontrado")
    re.series_objetivo = data.series_objetivo
    re.repeticiones_objetivo = data.repeticiones_objetivo
    session.add(re)
    session.commit()
    session.refresh(rutina)
    return _detalle(rutina, session)


@router.delete("/{rutina_id}/dias/{dia_id}/ejercicios/{re_id}")
def borrar_ejercicio(rutina_id: int, dia_id: int, re_id: int, current: Usuario = Depends(get_current_user), session: Session = Depends(get_session)):
    rutina = _get_propia(rutina_id, current, session)
    dia = session.get(RutinaDia, dia_id)
    if not dia or dia.rutina_id != rutina.id:
        raise HTTPException(status_code=404, detail="Día no encontrado")
    re = session.get(RutinaEjercicio, re_id)
    if not re or re.rutina_dia_id != dia.id:
        raise HTTPException(status_code=404, detail="Ejercicio del día no encontrado")
    session.delete(re)
    session.commit()
    session.refresh(rutina)
    return _detalle(rutina, session)
