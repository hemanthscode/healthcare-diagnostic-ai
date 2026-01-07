from fastapi import APIRouter
from ..core.config import get_settings

router = APIRouter(tags=["Health"])

settings = get_settings()


@router.get("/health", summary="Health check")
async def health():
    return {
        "status": "ok",
        "service": settings.SERVICE_NAME,
        "env": settings.ENV,
    }
