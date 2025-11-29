let display = document.getElementById("display");

function appendNumber(num) {
    if (display.textContent === "0" && num !== ".") {
        display.textContent = num;
    } else {
        display.textContent += num;
    }
}

function appendOperator(op) {
    display.textContent += " " + op + " ";
}

function clearDisplay() {
    display.textContent = "0";
}

function toggleSign() {
    let value = parseFloat(display.textContent);
    display.textContent = (value * -1).toString();
}

function percent() {
    display.textContent = (parseFloat(display.textContent) / 100).toString();
}

function calculate() {
    try {
        display.textContent = eval(display.textContent.replace("÷", "/").replace("×", "*"));
    } catch {
        display.textContent = "Error";
    }
}
