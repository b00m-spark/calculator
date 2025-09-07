const operand1 = 1;
const operand2 = 2;
const operator = "+";

function operate(operand1, operand2, operator)
{
    switch (operator)
    {
        case "+":
            return (operand1 + operand2);
        case "-":
            return (operand1 - operand2);
        case "*":
            return (operand1 * operand2);
        case "/":
            return (operand1 / operand2);
        default:
            return;
    }
}

