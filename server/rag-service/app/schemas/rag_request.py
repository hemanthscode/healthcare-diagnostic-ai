from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class SymptomInfo(BaseModel):
    reported: str
    severity: Optional[int] = None
    duration: Optional[str] = None
    onset_time: Optional[datetime] = None
    associated_symptoms: List[str] = Field(default_factory=list)


class LabSummary(BaseModel):
    summary: Optional[str] = None
    abnormalities: List[str] = Field(default_factory=list)


class XRaySummary(BaseModel):
    findings: Optional[str] = None
    severity: Optional[str] = None


class ECGSummary(BaseModel):
    interpretation: Optional[str] = None
    risk_level: Optional[str] = None


class DiagnosticsInfo(BaseModel):
    labs: Optional[LabSummary] = None
    xray: Optional[XRaySummary] = None
    ecg: Optional[ECGSummary] = None


class RagRequest(BaseModel):
    patient_id: str
    case_id: str
    mcp_id: Optional[str] = None

    symptoms: SymptomInfo
    diagnostics: DiagnosticsInfo

    timestamp: datetime = Field(default_factory=datetime.utcnow)
