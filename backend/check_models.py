from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

for model in client.models.list():
    print(model.name)

    # Print supported methods if available
    if hasattr(model, "supported_actions"):
        print("  ", model.supported_actions)