from pydantic import BaseModel, Field
from typing import List, Literal, Optional
from datetime import datetime


class LabTestInput(BaseModel):
    test_name: str = Field(..., description="Name of the lab test")
    value: float = Field(..., description="Measured value")
    unit: str = Field(..., description="Unit of measurement")
    reference_range: str = Field(..., description="Reference range string, e.g. 12-17 g/dL")


class LabTestResult(BaseModel):
    test_name: str
    value: float
    unit: str
    reference_range: str
    status: Literal["normal", "low", "high"]
    interpretation: str


class LabsRequest(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    tests: List[LabTestInput]
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class LabsAnalysis(BaseModel):
    tests: List[LabTestResult]
    abnormalities: List[str]
    summary: str


class LabsResponse(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    analysis: LabsAnalysis
    generated_at: datetime = Field(default_factory=datetime.utcnow)
