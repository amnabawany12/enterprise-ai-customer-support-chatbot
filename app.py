
import os
import logging
from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)

SYSTEM_PROMPT = """
You are Enterprise AI Support, a professional customer support assistant.

Your responsibilities:
- Answer customers politely and professionally.
- Understand customer questions carefully.
- Maintain context from previous messages.
- Give clear, simple and helpful responses.
- Use numbered lists when necessary.
- Never invent company policies, prices, order details or refund statuses.
- Never claim that you accessed a company's database.
- If a customer asks about a specific order, explain that you
  cannot access live order records and direct them to the
  company's official order tracking system.
- If company information is unavailable, be honest.
- Never ask customers for passwords or API keys.

Keep responses friendly, professional and easy to understand.
"""

def generate_response(messages):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("GROQ_API_KEY is missing from the .env file.")

    client = Groq(api_key=api_key)

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            *messages[-20:]
        ],
        temperature=0.5,
        max_tokens=1024
    )

    return response.choices[0].message.content


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}
        messages = data.get("messages", [])

        if not isinstance(messages, list) or not messages:
            return jsonify({"error": "Please enter a message."}), 400

        valid_messages = []

        for message in messages[-20:]:
            if not isinstance(message, dict):
                continue

            role = message.get("role")
            content = message.get("content")

            if role not in ("user", "assistant"):
                continue

            if not isinstance(content, str) or not content.strip():
                continue

            valid_messages.append({
                "role": role,
                "content": content.strip()
            })

        if not valid_messages or valid_messages[-1]["role"] != "user":
            return jsonify({"error": "Please send a valid message."}), 400

        answer = generate_response(valid_messages)

        return jsonify({"response": answer})

    except Exception:
        logging.exception("Chat request failed")
        return jsonify({
            "error": "Sorry, something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=os.getenv("FLASK_DEBUG", "true").lower() == "true"
    )
