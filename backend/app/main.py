from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_db
from app.routers import auth, ejercicios, rutinas, registros, mediciones, asistencia


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="Gym App API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(ejercicios.router, prefix="/ejercicios", tags=["ejercicios"])
app.include_router(rutinas.router, prefix="/rutinas", tags=["rutinas"])
app.include_router(registros.router, prefix="/registros", tags=["registros"])
app.include_router(mediciones.router, prefix="/mediciones", tags=["mediciones"])
app.include_router(asistencia.router, prefix="/asistencia", tags=["asistencia"])


@app.get("/")
def root():
    return {"ok": True, "app": "gym-api"}
