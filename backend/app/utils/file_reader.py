import pdfplumber
from docx import Document


def extract_text(file_path: str) -> str:
    if file_path.endswith(".pdf"):
        return read_pdf(file_path)

    if file_path.endswith(".docx"):
        return read_docx(file_path)

    if file_path.endswith(".txt"):
        return read_txt(file_path)

    raise ValueError("Unsupported file type")


def read_pdf(file_path: str):
    text = ""

    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

    return text


def read_docx(file_path: str):
    document = Document(file_path)

    return "\n".join(
        paragraph.text
        for paragraph in document.paragraphs
    )


def read_txt(file_path: str):
    with open(file_path, "r", encoding="utf-8") as file:
        return file.read()