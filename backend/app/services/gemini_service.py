import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_response(prompt: str):

    response = client.models.generate_content(
        model="gemini-flash-latest",
        contents=prompt,
    )

    return response.text


def stream_response(prompt: str):

    response = client.models.generate_content_stream(
        model="gemini-flash-latest",
        contents=prompt,
    )

    for chunk in response:
        if chunk.text:
            yield chunk.text