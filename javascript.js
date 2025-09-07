let operand1 = "";
let operand2 = "";
let operator = "";

function operate(operand1, operand2, operator)
{
    switch (operator)
    {
        case "+":
            return Number((operand1 + operand2).toPrecision(12));
        case "-":       
            return Number((operand1 - operand2).toPrecision(12));
        case "*":
            return Number((operand1 * operand2).toPrecision(12));
        case "/":
            return Number((operand1 / operand2).toPrecision(12));
        default:
            return;
    }
}

const display = document.querySelector(".display");

const numberKeys = document.querySelectorAll(".number-key");
let operand = "";
numberKeys.forEach(key => {
    key.addEventListener("click", () => {
        if (operand === "")
            display.textContent = "";
        display.textContent += key.textContent;
        operand += key.textContent;
    })
})

const operatorKeys = document.querySelectorAll(".operator-key");
operatorKeys.forEach(key => {
    key.addEventListener("click", () => {
        if (operand1 === "")
            operand1 = operand;
        else
            operand2 = operand;
        operand = "";
        operator = key.textContent;
    })
})

const equalKey = document.querySelector(".equal-key");
equalKey.addEventListener("click", ()=> {
    operand2 = operand;
    operand = "";
    let result = operate(Number(operand1), Number(operand2), operator);
    display.textContent = result;
})