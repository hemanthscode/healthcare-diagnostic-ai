import os
from functools import lru_cache

from dotenv import load_dotenv

load_dotenv()


class Settings:
    ENV: str = os.getenv("ENV", "development")
    SERVICE_NAME: str = os.getenv("SERVICE_NAME", "rag-service")
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", 8002))
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "info")

    GROQ_API_KEY: str | None = os.getenv("GROQ_API_KEY")
    GROQ_MODEL_NAME: str = os.getenv("GROQ_MODEL_NAME", "llama3-8b-8192")


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
