
from dotenv import load_dotenv

load_dotenv()

from flask import Flask, request, jsonify

import os

from flask_cors import CORS

from services.plant_analisys import analyze_plant
from services.chat import chat_with_plant


load_dotenv()

app = Flask(__name__)

# Maximum request size: 10 MB
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

CORS(app)


@app.route("/api/plants/analyze", methods=["POST"])
def analyze():

    data = request.get_json(silent=True)

    if not data or not data.get("image"):
        return jsonify({
            "error": "Image is required"
        }), 400

    try:
        result = analyze_plant(data["image"])

        return jsonify(result.model_dump()), 200

    except ValueError as error:
        return jsonify({
            "error": str(error)
        }), 400

    except Exception:
        app.logger.exception("Plant analysis failed")

        return jsonify({
            "error": "Could not analyze the plant"
        }), 500


@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Invalid request"
        }), 400

    question = data.get("question")
    plant = data.get("plant")
    history = data.get("history", [])

    if not question or not isinstance(question, str):
        return jsonify({
            "error": "Question is required"
        }), 400

    if not isinstance(plant, dict):
        return jsonify({
            "error": "Plant information is required"
        }), 400

    if not isinstance(history, list):
        return jsonify({
            "error": "Invalid conversation history"
        }), 400

    try:
        response = chat_with_plant(
            question=question,
            plant=plant,
            history=history
        )

        return jsonify({
            "response": response
        }), 200

    except Exception:
        app.logger.exception("Chat request failed")

        return jsonify({
            "error": "Could not generate a response"
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
