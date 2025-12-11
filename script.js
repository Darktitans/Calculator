let previous="";
let operator = document.querySelector(".operator");

function operate(n1, operator, n2) {
    let result = 0;
    switch (operator) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '÷':
            if (n2 === 0) return "LOL NO";
            result = n1 / n2;
            break;
    }
    return Math.round(result * 1000) / 1000;
}

let buttons = document.querySelectorAll("button");
const currentScreen = document.querySelector(".current-operand");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;
        const operators = ['+', '-', '*', '÷'];
        if (value === "AC") {
            currentScreen.textContent = "";
        } 
        else if (value === "DEL") {
            let content = currentScreen.textContent;
            previous=content;
            currentScreen.textContent = content.slice(0, -1);
        } 
        else if(value==="<"){
            currentScreen.textContent=previous;
        }
        else if (value === "=") {
            let content = currentScreen.textContent;
            let operator = operators.find(op => content.includes(op));

            if (!operator) {
                return;
            }
            let commaindex = content.indexOf(operator);
            const left = Number(content.slice(0, commaindex));
            const mid = operator; 
            const right = Number(content.slice(commaindex + 1));

            let result = operate(left, mid, right);
            previous=content;
            currentScreen.textContent = result;
        } 
        else if (operators.includes(value)) { 
            let content = currentScreen.textContent;
            const existingOp = operators.find(op => content.includes(op));

            if (existingOp) {
                if (operators.includes(content.slice(-1))) {
                    currentScreen.textContent = content.slice(0, -1) + value;
                }
                else {
                    let splitIndex = content.indexOf(existingOp);
                    let left = Number(content.slice(0, splitIndex));
                    let right = Number(content.slice(splitIndex + 1));
                    
                    let result = operate(left, existingOp, right);
                    previous=content;
                    currentScreen.textContent = result + value; 
                }
            } 
            else {
                previous=content;
                currentScreen.textContent += value;
            }
        }
        else {
            if (value === ".") {
                let text = currentScreen.textContent;
                let canAddDot = true;
                for (let i = text.length - 1; i >= 0; i--) {
                    let char = text[i];
                    if (char === '+' || char === '-' || char === '*' || char === '÷') {
                        break;
                    }
                    if (char === '.') {
                        canAddDot = false;
                        break;
                    }
                }
                if (canAddDot) {
                    previous=currentScreen.textContent;
                    currentScreen.textContent += value;
                }
            } 
            else {
                previous=currentScreen.textContent;
                currentScreen.textContent += value;
            }
        }
    });
});