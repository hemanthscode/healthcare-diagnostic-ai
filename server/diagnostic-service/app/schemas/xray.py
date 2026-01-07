from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class XRayRequest(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    image_base64: str = Field(..., description="X-ray image encoded as base64 string")
    body_part: str = Field(default="chest", description="Body region, e.g. chest")
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class XRayResult(BaseModel):
    findings: str
    confidence: float
    severity: str


class XRayResponse(BaseModel):
    patient_id: str
    case_id: Optional[str] = None
    mcp_id: Optional[str] = None
    result: XRayResult
    generated_at: datetime = Field(default_factory=datetime.utcnow)
