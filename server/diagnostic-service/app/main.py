from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import get_settings
from .core.logging import setup_logging
from .routers.health import router as health_router
from .routers.labs import router as labs_router
from .routers.xray import router as xray_router
from .routers.ecg import router as ecg_router


def create_app() -> FastAPI:
    settings = get_settings()
    setup_logging()

    app = FastAPI(
      title="Diagnostic Service",
      version="1.0.0",
      description="MVP diagnostic microservice for labs, X-ray, and ECG",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router)
    app.include_router(labs_router, prefix="/api/diagnostics")
    app.include_router(xray_router, prefix="/api/diagnostics")
    app.include_router(ecg_router, prefix="/api/diagnostics")

    return app


app = create_app()
