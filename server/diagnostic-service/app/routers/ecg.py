from fastapi import APIRouter, HTTPException
from ..schemas.ecg import ECGRequest, ECGResponse
from ..services.ecg_analyzer import analyze_ecg

router = APIRouter(tags=["ECG"])


@router.post("/ecg", response_model=ECGResponse, summary="Analyze ECG summary data")
async def analyze_ecg_endpoint(payload: ECGRequest):
    try:
        result = analyze_ecg(payload)
        return ECGResponse(
            patient_id=payload.patient_id,
            case_id=payload.case_id,
            mcp_id=payload.mcp_id,
            result=result,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))  # noqa: B904
