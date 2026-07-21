// Question 1
let num1 = +prompt("Enter a number:");
if (num1 > 0) {
    alert("Positive");
} else {
    alert("Negative");
}

// Question 2
let num2 = +prompt("Enter a number:");
if (num2 % 2 === 0) {
    alert("Even");
} else {
    alert("Odd");
}

// Question 3
let age1 = +prompt("Enter your age:");
if (age1 >= 18) {
    alert("Eligible to vote");
} else {
    alert("Not eligible to vote");
}

// Question 4
let marks = +prompt("Enter your marks:");
if (marks >= 50) {
    alert("Passed");
} else {
    alert("Failed");
}

// Question 5
let num3 = +prompt("Enter a number:");
if (num3 > 100) {
    alert("Large Number");
} else {
    alert("Small Number");
}

// Question 6
let password = prompt("Enter password:");
if (password === "admin123") {
    alert("Login Successful");
} else {
    alert("Incorrect Password");
}

// Question 7
let balance = +prompt("Enter your balance:");
let price = +prompt("Enter item price:");
if (balance >= price) {
    alert("Purchase Successful");
} else {
    alert("Insufficient Balance");
}

// Question 8
let temperature = +prompt("Enter temperature:");
if (temperature > 30) {
    alert("It's Hot");
} else {
    alert("Weather is Pleasant");
}

// Question 9
let num4 = +prompt("Enter a number:");
if (num4 % 5 === 0) {
    alert("Divisible by 5");
} else {
    alert("Not Divisible by 5");
}

// Question 10
let light = prompt("Enter traffic light color:");
if (light.toLowerCase() === "green") {
    alert("Go");
} else {
    alert("Stop");
}

// Question 11
let username = prompt("Enter username:");
if (username === "admin") {
    alert("Welcome Admin");
} else {
    alert("Access Denied");
}

// Question 12
let height = +prompt("Enter your height in cm:");
if (height >= 170) {
    alert("Tall");
} else {
    alert("Average Height");
}

// Question 13
let isLoggedIn = prompt("Are you logged in? (true/false)");
if (isLoggedIn === "true") {
    alert("Welcome Back");
} else {
    alert("Please Login");
}

// Question 14
let age2 = +prompt("Enter your age:");
if (age2 >= 60) {
    alert("Senior Citizen");
} else {
    alert("Not a Senior Citizen");
}

// Question 15
let shopOpen = prompt("Is the shop open? (true/false)");
if (shopOpen === "true") {
    alert("Shop is Open");
} else {
    alert("Shop is Closed");
}