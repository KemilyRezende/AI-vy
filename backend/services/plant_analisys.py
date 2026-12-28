
import base64
import re

import time

from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.messages import HumanMessage, SystemMessage

from schemas.plant import PlantAnalysis


llm = ChatGoogleGenerativeAI(
    model="gemini-3.6-flash",
    thinking_level="low"
)

structured_llm = llm.with_structured_output(PlantAnalysis)


def analyze_plant(image_base64: str) -> PlantAnalysis:

    total_start = time.perf_counter()

    # Remove the Data URL prefix, if present
    match = re.match(
        r"^data:(image/[\w.+-]+);base64,(.*)$",
        image_base64,
        re.DOTALL
    )

    if match:
        mime_type = match.group(1)
        encoded_image = match.group(2)
    else:
        mime_type = "image/jpeg"
        encoded_image = image_base64

    decode_start = time.perf_counter()
    # Validate Base64
    try:
        image_bytes = base64.b64decode(
            encoded_image,
            validate=True
        )
    except Exception:
        raise ValueError("Invalid Base64 image")

    decode_time = time.perf_counter() - decode_start

    if not mime_type.startswith("image/"):
        raise ValueError("Invalid image format")

    if not image_bytes:
        raise ValueError("Empty image")

    message = [
        SystemMessage(
            content="""
            You are AI·vy, a plant identification and care assistant.

            Identify the plant in the provided image.

            Return:
            - Common name
            - Scientific name
            - Short description
            - Lighting requirements
            - Watering requirements
            - Ideal temperature
            - Toxicity to cats and dogs

            Be concise, practical and factual.
            If identification is uncertain, state that.
            """
        ),
        HumanMessage(
            content=[
                {
                    "type": "text",
                    "text": "Identify this plant and provide its care guide."
                },
                {
                    "type": "image_url",
                    "image_url": (
                        f"data:{mime_type};base64,{encoded_image}"
                    )
                }
            ]
        )
    ]

    gemini_start = time.perf_counter()

    result = structured_llm.invoke(message)

    gemini_time = time.perf_counter() - gemini_start
    total_time = time.perf_counter() - total_start

    print(
        f"Plant analysis | Decode: {decode_time:.2f}s | "
        f"Gemini: {gemini_time:.2f}s | Total: {total_time:.2f}s"
    )
    return result
