from app.rag.documents import DOCUMENTS

def retrieve_context(query: str) -> str:
    query_lower = query.lower()
    matches = []

    for doc in DOCUMENTS:
        for kw in doc["keywords"]:
            if kw.lower() in query_lower:
                matches.append(doc)
                break

    if not matches:
        return ""

    context = "\n\n".join(
        f"{doc['title']}:\n{doc['content']}" for doc in matches
    )

    return context
