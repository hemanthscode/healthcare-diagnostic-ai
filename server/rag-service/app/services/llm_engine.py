import json
import logging
from typing import Dict, Any, Optional

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from ..core.config import get_settings

logger = logging.getLogger(__name__)
settings = get_settings()


def _extract_first_json_object(text: str) -> Optional[str]:
    """
    Try to extract the first top-level JSON object from an LLM response.
    This handles cases where the model adds text before/after the JSON.
    """
    start = text.find("{")
    if start == -1:
        return None

    depth = 0
    for i in range(start, len(text)):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                # end of first JSON object
                return text[start : i + 1]
    return None


class LlmEngine:
    def __init__(self):
        if not settings.GROQ_API_KEY:
            raise RuntimeError("GROQ_API_KEY is not set")

        self.llm = ChatGroq(
            groq_api_key=settings.GROQ_API_KEY,
            model_name=settings.GROQ_MODEL_NAME,
            temperature=0.1,
        )

        self.prompt = ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    self._load_system_prompt(),
                ),
                (
                    "user",
                    (
                        "Patient case:\n"
                        "Symptoms:\n{symptoms}\n\n"
                        "Diagnostics:\n{diagnostics}\n\n"
                        "Follow ALL system instructions and return ONLY the JSON."
                    ),
                ),
            ],
            template_format="f-string",
        )

        self.chain = self.prompt | self.llm | StrOutputParser()

    @staticmethod
    def _load_system_prompt() -> str:
        prompt_path = "app/prompts/medical_prompt.txt"
        try:
            with open(prompt_path, "r", encoding="utf-8") as f:
                return f.read()
        except FileNotFoundError:
            logger.warning("Prompt file not found, using fallback prompt")
            return (
                "You are a medical reasoning assistant. "
                "Return ONLY valid JSON with keys 'differential_diagnoses' and 'recommendation'."
            )

    async def generate(self, symptoms: Dict[str, Any], diagnostics: Dict[str, Any]) -> Dict[str, Any]:
        """
        Call Groq LLM via LangChain and return parsed JSON.
        If parsing fails, return a safe fallback structure.
        """
        input_payload = {
            "symptoms": json.dumps(symptoms, ensure_ascii=False, indent=2),
            "diagnostics": json.dumps(diagnostics, ensure_ascii=False, indent=2),
        }

        logger.debug("Calling LLM with payload", extra={"payload": input_payload})

        raw = await self.chain.ainvoke(input_payload)

        logger.debug("Raw LLM response", extra={"raw": raw})

        # 1) Try direct JSON parse
        data = self._try_parse_json(raw)
        if data is not None:
            return data

        # 2) Try to extract JSON substring and parse
        extracted = _extract_first_json_object(raw)
        if extracted is not None:
            logger.warning("Trying to parse extracted JSON substring")
            data = self._try_parse_json(extracted)
            if data is not None:
                return data

        # 3) Fallback
        logger.warning("LLM returned non-JSON, using fallback response")
        return {
            "differential_diagnoses": [],
            "recommendation": {
                "priority": "routine",
                "actions": ["LLM output could not be parsed as JSON"],
                "emergency_flags": [],
            },
            "raw_text": raw,
        }

    @staticmethod
    def _try_parse_json(text: str) -> Optional[Dict[str, Any]]:
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            return None


llm_engine = LlmEngine()
