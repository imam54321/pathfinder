from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

model = joblib.load("model/major_model.pkl")

features = [
    "math_score",
    "informatics_score",
    "art_score",
    "tech_interest",
    "design_interest",
    "logic_skill",
    "communication_skill",
]

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "PathFinder AI Service is running"
    })

@app.route("/predict-major", methods=["POST"])
def predict_major():
    data = request.json

    input_data = pd.DataFrame([{
        "math_score": data["math_score"],
        "informatics_score": data["informatics_score"],
        "art_score": data["art_score"],
        "tech_interest": data["tech_interest"],
        "design_interest": data["design_interest"],
        "logic_skill": data["logic_skill"],
        "communication_skill": data["communication_skill"],
    }])

    prediction = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]

    result = []
    for major, probability in zip(model.classes_, probabilities):
        result.append({
            "major": major,
            "score": round(float(probability) * 100, 2)
        })

    result = sorted(result, key=lambda x: x["score"], reverse=True)

    return jsonify({
        "recommended_major": prediction,
        "scores": result
    })

if __name__ == "__main__":
    app.run(port=5000, debug=True)