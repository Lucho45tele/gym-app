from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
    database_url: str = "sqlite:///./gym.db"
    jwt_secret: str = "dev-secret-cambiar"
    jwt_expire_days: int = 7

settings = Settings()
