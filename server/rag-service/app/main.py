from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import get_settings
from .core.logging import setup_logging
from .routers.health import router as health_router
from .routers.rag import router as rag_router


def create_app() -> FastAPI:
    settings = get_settings()
    setup_logging()

    app = FastAPI(
        title="RAG Service",
        version="1.0.0",
        description="MVP RAG microservice using Groq LLM",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router)
    app.include_router(rag_router, prefix="/api/rag")

    return app


app = create_app()
