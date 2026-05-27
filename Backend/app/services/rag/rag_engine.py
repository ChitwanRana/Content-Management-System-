from app.services.rag.extractor import extract_text_from_blocks
from app.services.rag.chunker import chunk_text
from app.services.rag.vectorstore import VectorStore
from groq import Groq  #type:ignore
import os

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def summarize_text(content):

    text = extract_text_from_blocks(content) 

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "system", "content": "Summarize clearly and concisely."},
            {"role": "user", "content": f"Summarize this:\n{text}"}
        ]
    )

    return response.choices[0].message.content

def ask_question(content, question: str):

    #  1. extract
    text = extract_text_from_blocks(content)

    #  2. chunk
    chunks = chunk_text(text)

    if not chunks:
        return "No relevant data found"

    #  3. vector store
    store = VectorStore()
    store.build_index(chunks)

    #  4. search WITH scores
    results = store.search(question, return_scores=True)

    #  5. threshold check
    RELEVANCE_THRESHOLD = 1.5 

    filtered_chunks = []

    for chunk, score in results:
        if score < RELEVANCE_THRESHOLD:  #  lower = more relevant
            filtered_chunks.append(chunk)

    #  6. NO MATCH CASE (IMPORTANT)
    if not filtered_chunks:
        return "No relevant data found"

    #  7. build context
    context = "\n".join(filtered_chunks)

    #  8. ask LLM
    prompt = f"""
    Answer using ONLY the given context.
    If answer is not in context, say: "No relevant data found".

    Context:
    {context}

    Question:
    {question}
    """

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "system", "content": "Strictly follow instructions."},
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content
