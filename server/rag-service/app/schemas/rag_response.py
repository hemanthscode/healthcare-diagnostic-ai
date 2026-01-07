from pydantic import BaseModel, Field
from typing import List
from datetime import datetime


class DifferentialDiagnosis(BaseModel):
    diagnosis: str
    probability: float = Field(..., ge=0.0, le=1.0)
    reasoning: str
    guideline_reference: str


class Recommendation(BaseModel):
    priority: str
    actions: List[str]
    emergency_flags: List[str] = Field(default_factory=list)


class RagResponse(BaseModel):
    patient_id: str
    case_id: str
    mcp_id: str | None = None

    differential_diagnoses: List[DifferentialDiagnosis]
    recommendation: Recommendation

    generated_at: datetime = Field(default_factory=datetime.utcnow)
