# Student Placement Predictor 🎓

## 📌 Project Overview
This project predicts whether a student will be **placed** in a company based on their academic performance and other relevant features.  
It uses **Machine Learning** to provide accurate placement predictions and is built as a **Flask web application** for easy interaction.

---

## 🛠 Tech Stack
- **Python 3.x**
- **Flask** – Web framework
- **NumPy & Pandas** – Data manipulation
- **Scikit-learn** – Machine Learning model (classification)
- **HTML / CSS / JS** – Frontend templates
- **Pickle (`model.pkl`)** – Pre-trained ML model

---

## 📁 Project Structure

Prediction/
├── backend/
│ ├── app.py # Main Flask application
│ ├── script/ # Scripts for model training (if any)
│ ├── templates/ # HTML templates
│ └── static/ # CSS/JS files
├── .gitignore
├── README.md
└── requirements.txt # Python dependencies

> **Note:** The trained model (`model.pkl`) is ignored in Git and can be generated using the training script.

---

## 🚀 How to Run

1. **Clone the repository**
```bash
git clone https://github.com/udaygupta9081/student-placement-predictor.git
cd student-placement-predictor/backend
Create and activate virtual environment
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
Install dependencies
pip install -r requirements.txt
Run the Flask app
python app.py
Open your browser and go to:
http://127.0.0.1:5000


📊 ML Model

Algorithm: Random Forest / Logistic Regression (replace with your actual model)

Input features: Academic scores, skills, and other student info

Output: Placement Prediction – “Placed” or “Not Placed”

Model is saved in model.pkl using pickle for inference in the Flask app

📈 Results

Accuracy: 97.7% (replace with your model accuracy)

Confusion matrix and other metrics can be added in the training notebook

👤 Author

Uday Gupta

GitHub

Data Science enthusiast | Python & ML Developer

⚡ Future Improvements

Add more ML algorithms for comparison

Improve frontend design

Deploy on Heroku / Streamlit / Flask server

Add user authentication for multiple students

📄 License

This project is open-source and free to use for learning and portfolio purposes.
