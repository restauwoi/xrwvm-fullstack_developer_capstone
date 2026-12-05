"""Flask sentiment service using VADER compound scores."""

import os

from flask import Flask, jsonify, request
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

app = Flask(__name__)
analyzer = SentimentIntensityAnalyzer()


@app.get("/")
def health():
    return jsonify(service="sentiment")


@app.get("/analyze")
def analyze():
    text = request.args.get("text", "").strip()
    if not 0 < len(text) <= 2000:
        return jsonify(error="Provide review text between 1 and 2000 characters."), 400
    score = analyzer.polarity_scores(text)["compound"]
    sentiment = "positive" if score >= 0.05 else "negative" if score <= -0.05 else "neutral"
    return jsonify(sentiment=sentiment, compound=score)


if __name__ == "__main__":
    app.run(host=os.environ.get("HOST", "127.0.0.1"), port=int(os.environ.get("PORT", "5050")))
