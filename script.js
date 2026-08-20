function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display");

    try {
        let expression = display.value;
        let result = eval(expression);

        display.value = result;

        addHistory(expression, result);

    } catch {
        display.value = "Error";
    }
}

function squareRoot() {
    let display = document.getElementById("display");
    let value = parseFloat(display.value);

    if (value >= 0) {
        let result = Math.sqrt(value);
        display.value = result;
        addHistory("√" + value, result);
    } else {
        display.value = "Error";
    }
}

function square() {
    let display = document.getElementById("display");
    let value = parseFloat(display.value);

    let result = value * value;

    display.value = result;
    addHistory(value + "²", result);
}

function reciprocal() {
    let display = document.getElementById("display");
    let value = parseFloat(display.value);

    if (value !== 0) {
        let result = 1 / value;
        display.value = result;
        addHistory("1/" + value, result);
    } else {
        display.value = "Error";
    }
}

function toggleSign() {
    let display = document.getElementById("display");
    let value = parseFloat(display.value);

    display.value = -value;
}

function addHistory(expression, result) {
    let historyList = document.getElementById("historyList");

    let item = document.createElement("div");

    item.className = "history-item";

    item.textContent = expression + " = " + result;

    historyList.prepend(item);
}

function clearHistory() {
    document.getElementById("historyList").innerHTML = "";
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    let button = document.querySelector(".theme-btn");

    if (document.body.classList.contains("dark")) {
        button.textContent = "☀️";
    } else {
        button.textContent = "🌙";
    }
}

/* KEYBOARD SUPPORT */

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});