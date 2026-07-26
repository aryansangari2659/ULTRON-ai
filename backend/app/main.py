import os

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.utils.file_reader import extract_text
from app.services.gemini_service import (
    generate_response,
    stream_response,
)

# Load environment variables
load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Models
# -----------------------------

class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]
    document: str = ""


# -----------------------------
# Helper Function
# -----------------------------

def build_prompt(request: ChatRequest) -> str:
    prompt = ""

    # Add uploaded document
    if request.document.strip():
        prompt += (
            "The user uploaded the following document.\n"
            "Use it as context when answering the user's questions.\n\n"
            f"{request.document}\n\n"
        )

    # Add conversation history
    for message in request.messages:
        role = (
            "User"
            if message.role == "user"
            else "Assistant"
        )

        prompt += f"{role}: {message.content}\n"

    return prompt


# -----------------------------
# Home
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to ULTRON AI 🚀"
    }


# -----------------------------
# Normal Chat
# -----------------------------

@app.post("/chat")
def chat(request: ChatRequest):

    prompt = build_prompt(request)

    try:
        reply = generate_response(prompt)

        return {
            "reply": reply
        }

    except Exception as e:
        import traceback

        traceback.print_exc()

        return {
            "reply": f"Backend Error: {str(e)}"
        }


# -----------------------------
# Streaming Chat
# -----------------------------

@app.post("/chat-stream")
def chat_stream(request: ChatRequest):

    prompt = build_prompt(request)

    return StreamingResponse(
        stream_response(prompt),
        media_type="text/plain",
    )


# -----------------------------
# Upload File
# -----------------------------

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    upload_dir = "uploads"

    os.makedirs(upload_dir, exist_ok=True)

    file_path = os.path.join(
        upload_dir,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = extract_text(file_path)

    return {
        "filename": file.filename,
        "text": text,
    }