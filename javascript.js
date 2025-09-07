let operand1 = "";
let operand2 = "";
let operator = "";
let result = "";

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

//variable to store operand temporarily
let operand = "";
numberKeys.forEach(key => {
    key.addEventListener("click", () => {
        if (result != "")//if we're clicking the number right after clicking the "=", clear up
            clear();
        if (operand === "")//clear display when this is the 2nd operand
            display.textContent = "";
        display.textContent += key.textContent;
        operand += key.textContent;
    })
})

const operatorKeys = document.querySelectorAll(".operator-key");
operatorKeys.forEach(key => {
    key.addEventListener("click", () => {
        //decide where to store the previous input value
        if (operand1 === "")
            operand1 = operand;
        else if (operand != "")//if one operand already exists, and we now have a second operand, calculate and put the result in operand1
        {
            operand2 = operand;
            operand1 = operate(Number(operand1), Number(operand2), operator);
            operand2 = "";
            display.textContent = Number(operand1.toPrecision());
        }
        operand = "";
        operator = key.textContent;
        result = "";
    })
})

const equalKey = document.querySelector(".equal-key");
equalKey.addEventListener("click", ()=> {
    if (operand1 === "" || operand === "") //if we're missing the first or second operand, do nothing
        return;
    operand2 = operand;
    result = operate(Number(operand1), Number(operand2), operator);
    display.textContent = result;

    operand = operand2 = operator = "";
    operand1 = result;
})

function clear() {
    operand = operator = operand1 = operand2 = result = "";
    display.textContent = "";
}

const clearBtn = document.querySelector(".clear-btn");
clearBtn.addEventListener("click", clear);

