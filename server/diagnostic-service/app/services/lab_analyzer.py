from typing import List, Tuple
from ..schemas.labs import LabTestInput, LabTestResult, LabsAnalysis


REFERENCE_RANGES = {
    "Hemoglobin": (12.0, 17.5),
    "Blood Glucose Fasting": (70, 100),
    "Blood Glucose Random": (70, 140),
    "Troponin": (0.0, 0.04),
}


def _classify(test: LabTestInput) -> Tuple[str, str]:
    ref = REFERENCE_RANGES.get(test.test_name)
    if not ref:
        return "normal", "No reference range available, interpreted as normal for MVP."

    low, high = ref
    if test.value < low:
        return "low", f"{test.test_name} is below normal range. Could indicate deficiency or chronic disease."
    if test.value > high:
        return "high", f"{test.test_name} is above normal range. Further evaluation recommended."
    return "normal", f"{test.test_name} is within normal range."


def analyze_labs(tests: List[LabTestInput]) -> LabsAnalysis:
    results: List[LabTestResult] = []
    abnormalities: List[str] = []

    for t in tests:
        status, interpretation = _classify(t)
        res = LabTestResult(
            test_name=t.test_name,
            value=t.value,
            unit=t.unit,
            reference_range=t.reference_range,
            status=status,
            interpretation=interpretation,
        )
        results.append(res)
        if status != "normal":
            abnormalities.append(f"{t.test_name}: {t.value} {t.unit} ({status})")

    if not abnormalities:
        summary = "All lab values are within normal limits in this MVP analysis."
    else:
        summary = f"{len(abnormalities)} abnormal result(s) detected: " + "; ".join(abnormalities[:3])

    return LabsAnalysis(
        tests=results,
        abnormalities=abnormalities,
        summary=summary,
    )
