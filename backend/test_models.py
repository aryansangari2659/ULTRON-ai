from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

for model in client.models.list():
    print("= - test_models.py:10" * 50)
    print("Name: - test_models.py:11", model.name)
    print("Display Name: - test_models.py:12", getattr(model, "display_name", "N/A"))
    print("Supported Actions: - test_models.py:13", getattr(model, "supported_actions", "N/A"))