document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("predictForm");
  const result = document.getElementById("result");

  // ✅ Relative URL (works locally + deployed)
  const API_URL = "/predict";

  // ✅ MATCH MODEL TRAINING RANGE
  const LIMITS = {
    cgpa: { min: 1.0, max: 10.0 },
    iq: { min: 37, max: 233 }
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const cgpa = Number(document.getElementById("cgpa").value);
    const iq = Number(document.getElementById("iq").value);

    result.className = "mt-6 text-center text-lg font-bold";

    if (
      cgpa < LIMITS.cgpa.min || cgpa > LIMITS.cgpa.max ||
      iq < LIMITS.iq.min || iq > LIMITS.iq.max
    ) {
      result.textContent =
        `⚠️ Input out of range. CGPA: ${LIMITS.cgpa.min}–${LIMITS.cgpa.max}, IQ: ${LIMITS.iq.min}–${LIMITS.iq.max}`;
      result.classList.add("text-yellow-600");
      return;
    }

    result.textContent = "⏳ Predicting...";
    result.classList.add("text-indigo-600");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cgpa, iq })
      });

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();
      const prediction = data.prediction;

      if (prediction === 1) {
        result.textContent = "🎉 Placement is POSSIBLE for this profile.";
        result.className =
          "mt-6 text-center text-lg font-bold text-green-600";
      } else {
        result.textContent = "❌ Placement is NOT likely for this profile.";
        result.className =
          "mt-6 text-center text-lg font-bold text-red-600";
      }

    } catch (error) {
      result.textContent = "❌ Server connection failed.";
      result.className =
        "mt-6 text-center text-lg font-bold text-red-600";
    }
  });
});
