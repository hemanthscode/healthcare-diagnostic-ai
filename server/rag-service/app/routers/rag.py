from fastapi import APIRouter, HTTPException
import logging

from ..schemas.rag_request import RagRequest
from ..schemas.rag_response import RagResponse, DifferentialDiagnosis, Recommendation
from ..services.llm_engine import llm_engine
from ..services.vector_store import vector_store

logger = logging.getLogger(__name__)

router = APIRouter(tags=["RAG"])


@router.post(
    "/diagnosis",
    response_model=RagResponse,
    summary="Generate differential diagnosis and recommendations using Groq LLM",
)
async def generate_rag(payload: RagRequest):
    try:
        # Optionally retrieve external docs (not used in MVP)
        _docs = await vector_store.retrieve_context(
            payload.symptoms.model_dump(),
            payload.diagnostics.model_dump(),
        )

        llm_json = await llm_engine.generate(
            symptoms=payload.symptoms.model_dump(),
            diagnostics=payload.diagnostics.model_dump(),
        )

        diffs_raw = llm_json.get("differential_diagnoses", [])
        rec_raw = llm_json.get("recommendation", {})

        differential_diagnoses = []
        for d in diffs_raw:
            try:
                differential_diagnoses.append(
                    DifferentialDiagnosis(
                        diagnosis=d.get("diagnosis", "Unknown"),
                        probability=float(d.get("probability", 0.3)),
                        reasoning=d.get("reasoning", ""),
                        guideline_reference=d.get("guideline_reference", ""),
                    )
                )
            except Exception as e:
                logger.warning("Failed to parse differential diagnosis item: %s", e)

        recommendation = Recommendation(
            priority=rec_raw.get("priority", "routine"),
            actions=rec_raw.get("actions", []),
            emergency_flags=rec_raw.get("emergency_flags", []),
        )

        return RagResponse(
            patient_id=payload.patient_id,
            case_id=payload.case_id,
            mcp_id=payload.mcp_id,
            differential_diagnoses=differential_diagnoses,
            recommendation=recommendation,
        )
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("Error in RAG endpoint")
        raise HTTPException(status_code=500, detail=str(exc))  # noqa: B904
