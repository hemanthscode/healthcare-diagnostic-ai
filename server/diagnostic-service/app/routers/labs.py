from fastapi import APIRouter, HTTPException
from ..schemas.labs import LabsRequest, LabsResponse
from ..services.lab_analyzer import analyze_labs

router = APIRouter(tags=["Labs"])


@router.post("/labs", response_model=LabsResponse, summary="Analyze lab results")
async def analyze_labs_endpoint(payload: LabsRequest):
    try:
        analysis = analyze_labs(payload.tests)
        return LabsResponse(
            patient_id=payload.patient_id,
            case_id=payload.case_id,
            mcp_id=payload.mcp_id,
            analysis=analysis,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))  # noqa: B904
