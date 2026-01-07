from ..schemas.xray import XRayRequest, XRayResult


def analyze_xray(req: XRayRequest) -> XRayResult:
    # MVP: no real image analysis, just stub based on body_part
    if req.body_part.lower() == "chest":
        findings = "No obvious consolidation or pneumothorax detected in this MVP stub."
        confidence = 0.6
        severity = "low"
    else:
        findings = f"No critical abnormality detected for {req.body_part} in this MVP stub."
        confidence = 0.5
        severity = "low"

    return XRayResult(
        findings=findings,
        confidence=confidence,
        severity=severity,
    )
