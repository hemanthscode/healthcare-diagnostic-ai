from fastapi import APIRouter, HTTPException
from ..schemas.xray import XRayRequest, XRayResponse
from ..services.xray_analyzer import analyze_xray

router = APIRouter(tags=["XRay"])


@router.post("/xray", response_model=XRayResponse, summary="Analyze X-ray")
async def analyze_xray_endpoint(payload: XRayRequest):
    try:
        # In MVP we don't actually use the image, but the schema is ready.
        result = analyze_xray(payload)
        return XRayResponse(
            patient_id=payload.patient_id,
            case_id=payload.case_id,
            mcp_id=payload.mcp_id,
            result=result,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))  # noqa: B904
