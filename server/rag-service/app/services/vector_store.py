from typing import List, Dict


class VectorStoreStub:
    """MVP stub: no actual retrieval, just returns empty context."""

    async def retrieve_context(self, _symptoms: Dict, _diagnostics: Dict) -> List[Dict]:
        return []


vector_store = VectorStoreStub()
