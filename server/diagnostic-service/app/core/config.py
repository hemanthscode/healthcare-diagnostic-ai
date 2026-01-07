import os
from functools import lru_cache

from dotenv import load_dotenv

load_dotenv()


class Settings:
    ENV: str = os.getenv("ENV", "development")
    SERVICE_NAME: str = os.getenv("SERVICE_NAME", "diagnostic-service")
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", 8001))
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "info")


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
