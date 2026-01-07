from ..schemas.ecg import ECGRequest, ECGResult


def analyze_ecg(req: ECGRequest) -> ECGResult:
    # Very basic heuristic for MVP
    if req.st_elevation and req.chest_pain:
        interpretation = "Pattern concerning for possible acute coronary syndrome. Urgent evaluation recommended."
        risk_level = "high"
    elif req.hr > 110:
        interpretation = "Tachycardia present. Could be due to anxiety, infection, or cardiac cause."
        risk_level = "medium"
    else:
        interpretation = "No high-risk ECG features detected in this MVP analysis."
        risk_level = "low"

    return ECGResult(
        interpretation=interpretation,
        risk_level=risk_level,
    )
