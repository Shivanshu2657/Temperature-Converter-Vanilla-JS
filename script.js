const inputEl = document.getElementById("inputTemp");
const fromEl = document.getElementById("fromTemp");
const toEl = document.getElementById("toTemp");
const btnEl = document.getElementById("convertBtn");

// Keep button disabled unless all 3 fields are filled
function toggleButton() {
    if (inputEl.value !== "" && fromEl.value !== "" && toEl.value !== "") {
        btnEl.disabled = false;
    } else {
        btnEl.disabled = true;
    }
}

inputEl.addEventListener("input", toggleButton);
fromEl.addEventListener("change", toggleButton);
toEl.addEventListener("change", toggleButton);

function Convert() {
    let inputTemp = Number(inputEl.value);
    let fromChoice = fromEl.value;
    let toChoice = toEl.value;
    let ans;

    if (fromChoice === toChoice) {
        window.alert("Both temperatures are same, please enter a different one.");
        return;
    }

    if (fromChoice == "Celceus") {
        if (toChoice == "Fahrenheit") {
            ans = (inputTemp * 1.8) + 32;
        } else if (toChoice == "Kelvin") {
            ans = inputTemp + 273.15;
        }
    } else if (fromChoice == "Fahrenheit") {
        if (toChoice == "Celceus") {
            ans = (inputTemp - 32) / 1.8;
        } else if (toChoice == "Kelvin") {
            ans = ((inputTemp - 32) / 1.8) + 273.15;
        }
    } else if (fromChoice == "Kelvin") {
        if (toChoice == "Fahrenheit") {
            ans = ((inputTemp - 273.15) * 1.8) + 32;
        } else if (toChoice == "Celceus") {
            ans = inputTemp - 273.15;
        }
    }

    // Round to 2 decimal places cleanly
    ans = Number(ans.toFixed(2));

    document.getElementById("outTemp").textContent = inputTemp;
    document.getElementById("outFrom").textContent = fromChoice;
    document.getElementById("outTo").textContent = toChoice;
    document.getElementById("resultText").textContent = `${inputTemp} ${fromChoice} is ${ans} ${toChoice}`;

    // Show the output box
    document.querySelector(".result-boxes").style.display = "block";
}
