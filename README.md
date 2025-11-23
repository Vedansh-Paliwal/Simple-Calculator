# 📘 Calculator App

A clean and fully functional **Calculator Web App** built using **HTML, CSS, and JavaScript**.  
This project supports smooth user interaction, input validation, operator chaining, sign toggle, backspace support, and scrollable display.

---

## 🚀 Features

### ✔ Basic Arithmetic  
- Addition  
- Subtraction  
- Multiplication  
- Division  

### ✔ Smart Input Handling  
- Prevents multiple dots (`12.2.3` ❌)  
- Prevents leading zeros (`00012` ❌)  
- Prevents double operators (`5++3` ❌)  
- Prevents starting with an operator (`+5` ❌)  
- Prevents incomplete evaluation (`12+ =` ❌)

### ✔ Backspace Support  
- Deletes correctly depending on whether user is editing num1, operator, or num2  

### ✔ Clear Screen  
- Resets entire calculator state instantly  

### ✔ Toggle Sign (±)  
- Works for num1, num2, and even after getting result  
- Example: `5 → ± → -5`

### ✔ Fresh Start After "="  
- Typing a number replaces the result and starts a new calculation  
- Typing an operator uses the previous result and continues calculation

### ✔ Scrollable Display (Auto-scroll)  
- Long numbers automatically scroll horizontally  
- Latest digits are always visible  

---

## 🧩 Tech Stack

- **HTML5** – Structure  
- **CSS3** – Styling and layout  
- **JavaScript (Vanilla JS)** – Calculator logic and state management  

---

## 📂 Project Structure

📁 Simple Calculator
├── index.html # Main structure and buttons
├── style.css # UI styling
└── app.js # Calculator logic

---

## 🛠 How It Works

### 🔹 State Variables
- `num1` – First number  
- `num2` – Second number  
- `operator` – Selected operator (`+ - * /`)  
- `result` – Output of evaluation  
- `num1Done` – Whether num1 is complete  
- `justEvaluated` – Whether last action was "="  

### 🔹 Core Functions
- **updateDisplay()** – Updates UI and auto-scrolls  
- **clearScreen()** – Resets state  
- **backSpace()** – Handles deletion of digits/operators  
- **validityChecks()** – Prevents invalid input sequences  

---

## 📱 Display Behavior

- Text aligns to the right  
- Auto-scroll keeps latest digits in view  
- Smooth transitions between num1 → operator → num2 → result  

---

## 🔮 Future Improvements (Optional)
- Keyboard support (Enter, Backspace, numbers)  
- Thousand separators (e.g., `1,234,567`)  
- Scientific calculator features  
- History of calculations  
- Correct implementation of % operator

---

## 📄 License
This project is open-source and free to use.

---

## 🙌 Acknowledgements
Built with a focus on clean logic, correct state management, and realistic calculator behavior.