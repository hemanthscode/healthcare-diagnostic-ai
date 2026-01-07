from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class ECGRequest(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    hr: int = Field(..., description="Heart rate in bpm")
    st_elevation: bool = Field(False, description="Whether ST elevation is present")
    chest_pain: bool = Field(False, description="Chest pain reported")
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class ECGResult(BaseModel):
    interpretation: str
    risk_level: str


class ECGResponse(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    result: ECGResult
    generated_at: datetime = Field(default_factory=datetime.utcnow)
