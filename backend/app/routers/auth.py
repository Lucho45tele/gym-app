from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from app.database import get_session
from app.models import Usuario
from app.schemas import RegisterInput, LoginInput, ProfileUpdateInput
from app.auth import hash_password, verify_password, create_access_token
from app.deps import get_current_user

router = APIRouter()


@router.post("/register")
def register(data: RegisterInput, session: Session = Depends(get_session)):
    if session.exec(select(Usuario).where(Usuario.username == data.username)).first():
        raise HTTPException(status_code=400, detail="Ese username ya existe")
    user = Usuario(username=data.username, password_hash=hash_password(data.password))
    session.add(user)
    session.commit()
    session.refresh(user)
    return {"id": user.id, "username": user.username}


@router.post("/login")
def login(data: LoginInput, session: Session = Depends(get_session)):
    user = session.exec(select(Usuario).where(Usuario.username == data.username)).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")
    return {"access_token": create_access_token(user.id), "token_type": "bearer"}


@router.get("/me")
def me(current: Usuario = Depends(get_current_user)):
    return current


@router.put("/me")
def update_me(
    data: ProfileUpdateInput,
    current: Usuario = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(current, field, value)
    session.add(current)
    session.commit()
    session.refresh(current)
    return current
