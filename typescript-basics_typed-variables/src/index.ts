// Step 1: Declare a variable `age` with `let` and the type `number`, and give it a value.

// Step 2: Declare a variable `score` with `let` and the type `number`, with the value 0.

// Step 3: Declare a variable `username` with `const` and the type `string`, with the value "Alex".

// Step 4: Declare a variable `isAdmin` with `const` and the type `boolean`, with the value false.

// Step 5: Print all values to the console, e.g. "age: 25".

// Step 6: Try to assign a string to `age`. Read the error message, then remove the line again.

// Step 7: Declare a variable `level` with `let` and the value 1, but WITHOUT a type annotation.
// Hover over `level` in your editor: which type does TypeScript infer?
// Then try to assign "high" to `level`. Read the error message, then remove the line again.

let age: number = 25;
let score: number = 0;
const username: string = "Alex";
const isAdmin: boolean = false;

console.log(`age: ${age}`);
console.log(`score: ${score}`);
console.log(`username: ${username}`);
console.log(`isAdmin: ${isAdmin}`);

// age = "thirty"; // This line will cause a TypeScript error because `age` is of type number.

let level = 1; // TypeScript infers the type of `level` as number.

// level = "high"; // This line will cause a TypeScript error because `level` is inferred as number.
