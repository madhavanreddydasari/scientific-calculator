
let display = document.getElementById("display");

// Add numbers and operators
function appendValue(value) {
    display.value += value;
}

// Clear everything
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the answer
function calculate() {

    try {

        let expression = display.value;

        // Check for empty input
        if (expression === "") {
            return;
        }

        // Convert calculator symbols
        expression = expression.replace(/\^/g, "^");

        // Calculate using math.js
        let answer = math.evaluate(expression);

        // Show the result
        if (typeof answer === "number" &&
            !Number.isFinite(answer)) {
            display.value = "Error";
        } else {
            display.value = answer.toString();
        }

    } catch (error) {

        display.value = "Error";

    }
}
