let num1 = Number(prompt("Enter First Number:"));
let operator = prompt("Enter Operator (+, -, *, /):");
let num2 = Number(prompt("Enter Second Number:"));

let result;

switch (operator) {
    case "+":
        result = num1 + num2;
        break;

    case "-":
        result = num1 - num2;
        break;

    case "*":
        result = num1 * num2;
        break;

    case "/":
        if (num2 === 0) {
            console.log("Error: Division by zero is not allowed.");
        } else {
            result = num1 / num2;
        }
        break;

    default:
        console.log("Invalid Operator");
}

if (result !== undefined) {
    console.log("Result = " + result);
}