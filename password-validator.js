const readline = require("readline-sync");
let password;
let isValid = false;

do {
    password = readline.question("Please enter a password: ");

    let hasUpper = false;
    let hasNumber = false;

    for (let char of password){
        if (char >= 'A' && char <= 'Z') {
            hasUpper = true;
        }
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    if (password.length >= 8 && hasUpper && hasNumber) {
        console.log("Password is valid.");
        isValid = true;
    } else {
        console.log("Sorry, the password is not valid");
    }
} while (!isValid);

