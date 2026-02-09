function calculatePlan() {
    // Get user input values
    const name = document.getElementById('name').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activity = document.getElementById('activity').value;

    // Validation
    if (!name || !age || !gender || !height || !weight || !activity) {
        alert("⚠️ Please fill out all fields.");
        return;
    }

    // 1️⃣ BMI
    const heightM = height / 100;
    const bmi = (weight / (heightM ** 2)).toFixed(2);

    // 2️⃣ BMR (Mifflin–St Jeor Formula)
    let bmr;
    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // 3️⃣ TDEE (based on activity level)
    const factors = {
        "sedentary": 1.2,
        "light": 1.375,
        "moderate": 1.55,
        "active": 1.725,
        "very active": 1.9
    };
    const tdee = bmr * factors[activity];

    // 4️⃣ Target Calories for fat loss
    const calorieTarget = tdee - 500; // 500 kcal/day deficit

    // 5️⃣ Protein Intake (1.8g per kg)
    const protein = (weight * 1.8).toFixed(2);

    // 6️⃣ Projected Fat Loss in 75 days
    const fatLoss = ((500 * 75) / 7700).toFixed(2);

    // 7️⃣ Generate Output
    const resultBox = document.getElementById("result");
    resultBox.style.display = "block";
    resultBox.innerHTML = `
        <h3>🏋️ ${name}'s 75-Day Fitness Plan</h3>
        <p><b>BMI:</b> ${bmi}</p>
        <p><b>BMR:</b> ${bmr.toFixed(2)} kcal/day</p>
        <p><b>TDEE:</b> ${tdee.toFixed(2)} kcal/day</p>
        <p><b>Target Calories (Fat Loss):</b> ${calorieTarget.toFixed(2)} kcal/day</p>
        <p><b>Protein Intake:</b> ${protein} g/day</p>
        <p><b>Projected Fat Loss (75 Days):</b> ${fatLoss} kg</p>
        <hr>
        <p>✅ Maintain a balanced diet and light exercise daily.<br>
        💧 Stay hydrated & track progress weekly!</p>
    `;

    // Optional: Save results to local storage
    const userData = {
        name, age, gender, height, weight, activity,
        bmi, bmr, tdee, calorieTarget, protein, fatLoss
    };
    localStorage.setItem("fitnessData", JSON.stringify(userData));
}