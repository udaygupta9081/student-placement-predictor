import os
import pickle
import numpy as np
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)

# ✅ Serve HTML
@app.route("/")
def home():
    return render_template("index.html")

# ✅ Prediction API
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        cgpa = float(data["cgpa"])
        iq = float(data["iq"])

        # ✅ Optional safety check
        if not (1 <= cgpa <= 10 and 37 <= iq <= 233):
            return jsonify({"error": "Input out of training range"}), 400

        # 🔒 BUSINESS RULE (OPTION 2)
        if cgpa < 6.0 :
            return jsonify({"prediction": 0})
        if iq < 80:
            return jsonify({"prediction": 0})


        # 🤖 ML prediction
        features = np.array([[cgpa, iq]])
        prediction = int(model.predict(features)[0])

        return jsonify({"prediction": prediction})

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True)
