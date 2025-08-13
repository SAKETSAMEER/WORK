let btn = document.getElementById("submit");
let weight = document.getElementById("weight");
let height = document.getElementById("height");
let result = document.getElementById("result");

btn.addEventListener("click", function () {
    const w = parseFloat(weight.value);
    const h = parseFloat(height.value);

    if (!w || !h || w <= 0 || h <= 0) {
        result.textContent = "Please enter valid positive values for weight and height.";
        result.style.color = "red";
        return;
    }

    const bmi = (w / (h * h)).toFixed(2);
    let message = "";

    if (bmi < 18.5) {
        message = "Underweight";
        result.style.color = "blue";
    } else if (bmi < 24.9) {
        message = "Normal weight";
        result.style.color = "green";
    } else if (bmi <= 29.9) {
        message = "Overweight";
        result.style.color = "orange";
    } else {
        message = "Obese";
        result.style.color = "red";
    }

    result.textContent = `Your BMI is ${bmi} — ${message}`;
});
