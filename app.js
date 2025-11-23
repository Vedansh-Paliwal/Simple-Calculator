let boxes = document.querySelectorAll(".box");
let displaySection = document.querySelector(".display-section");

let num1 = "", num2 = "", operator = "", result;
let operators = ["/", "*", "+", "-"];
let num1Done = false;
let justEvaluated = false;

// ------------------------ DISPLAY HELPER ------------------------
function updateDisplay(text) {
    displaySection.innerText = text;
    displaySection.scrollLeft = displaySection.scrollWidth; 
}

// ------------------------ CLEAR ------------------------
function clearScreen() {
    num1 = "";
    num2 = "";
    operator = "";
    result = "";
    num1Done = false;
    justEvaluated = false;
    updateDisplay("");
}

// ------------------------ BACKSPACE ------------------------
function backSpace() {
    if (!num1 && !operator && !num2) return;

    if (num2.length > 0) {
        num2 = num2.slice(0, -1);
        updateDisplay(num2 ? num1 + operator + num2 : num1 + operator);
    }
    else if (operator) {
        operator = "";
        num1Done = false;
        updateDisplay(num1 || "");
    }
    else {
        num1 = num1.slice(0, -1);
        updateDisplay(num1 || "");
    }
}

// ------------------------ VALIDITY CHECKS ------------------------
function validityChecks(value) {

    if (operators.includes(value) && num1 == "") return false;

    if (operators.includes(value) && operator !== "" && num2 === "") return false;

    if (value === "." && !num1Done && num1.includes(".")) return false;

    if (!num1Done && num1 === "0" && (!isNaN(value) && value !== "")) return false;

    if (value === "." && num1Done && num2.includes(".")) return false;

    if (num1Done && num2 === "0" && (!isNaN(value) && value !== "")) return false;

    if (value === "=" && (num1 === "" || operator === "" || num2 === "")) return false;

    return true;
}

// ------------------------ MAIN CLICK LOGIC ------------------------
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        let value = box.dataset.value;

        if (value === "clear") {
            clearScreen();
            return;
        }

        if (value === "backspace") {
            backSpace();
            return;
        }

        // ------------------------ TOGGLE SIGN (+/-) ------------------------
        if (value === "toggle") {

            if (justEvaluated === true) {
                num1 = String(result);
                if (num1.startsWith("-")) num1 = num1.slice(1);
                else num1 = "-" + num1;

                updateDisplay(num1);
                num2 = "";
                operator = "";
                num1Done = false;
                justEvaluated = false;
                return;
            }

            if (!num1Done && num1 !== "") {
                if (num1.startsWith("-")) num1 = num1.slice(1);
                else num1 = "-" + num1;

                updateDisplay(num1);
                return;
            }

            if (num1Done && num2 !== "") {
                if (num2.startsWith("-")) num2 = num2.slice(1);
                else num2 = "-" + num2;

                updateDisplay(num1 + operator + num2);
                return;
            }

            return;
        }

        // ------------------------ FRESH START AFTER "=" ------------------------
        if (((!isNaN(value) && value !== "") || value === ".") && justEvaluated === true) {
            clearScreen();
            num1 = value;
            updateDisplay(num1);
            num1Done = false;
            justEvaluated = false;
            return;
        }

        // ------------------------ CHAINING AFTER "=" ------------------------
        if (operators.includes(value) && justEvaluated === true) {
            num1 = result;
            operator = value;
            num2 = "";
            updateDisplay(num1 + operator);
            num1Done = true;
            justEvaluated = false;
            return;
        }

        // ------------------------ VALIDATION ------------------------
        if (validityChecks(value) == false) {
            return;
        }

        // ------------------------ MAIN INPUT LOGIC ------------------------
        if (((!isNaN(value) && value !== "") || value === ".") && !num1Done) {
            num1 += value;
            updateDisplay(num1);
        }

        else if (operators.includes(value)) {
            num1Done = true;
            operator = value;
            updateDisplay(num1 + operator);
        }

        else if (num1Done && (((!isNaN(value) && value !== "") || value === "."))) {
            num2 += value;
            updateDisplay(num1 + operator + num2);
        }

        else if (value === "=") {
            let a = Number(num1);
            let b = Number(num2);

            let operations = {
                "+": (a, b) => a + b,
                "-": (a, b) => a - b,
                "*": (a, b) => a * b,
                "/": (a, b) => a / b
            };

            result = operations[operator](a, b);
            updateDisplay(result);
            justEvaluated = true;
        }
    });
});