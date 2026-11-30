// Snippet 1
let count: number = "3";

// Snippet 2
const names: string[] = ["Anna", "Ben", 42];

// Snippet 3
const user: { name: string; age: number } = { name: "Max" };
console.log(user.email);

// Snippet 4
const counter = undefined;
const next = counter + 1;
console.log(next);

// Question 1: Why would JavaScript not report any of these errors before running the code?
// Question 2: Which of the errors would be the hardest to find in a large JavaScript project?
//1. JavaScript is a dynamically typed language, which means that it does not enforce type checking at compile time. As a result, it allows variables to be assigned values of any type without raising errors. This flexibility can lead to runtime errors when the code is executed, as the type mismatches will only become apparent when the code runs.
//2. The hardest error to find in a large JavaScript project would likely be the one in Snippet 3, where the `user` object is missing the `email` property. This is because the error may not manifest until the code attempts to access `user.email`, which could be buried deep within the codebase. Additionally, if the `user` object is passed around or modified in various parts of the application, it can be challenging to trace back to the source of the error, making it more difficult to identify and fix.
