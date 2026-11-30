// Step 1: Predict the type of each variable below. Write your prediction into the comment,
// THEN hover over the variable in your editor and compare. Mark every wrong prediction with ❌ and think about why.

let city = "Berlin"; // Prediction: string
let population = 3_700_000; // Prediction: number
let isCapital = true; // Prediction: boolean
const hobbies = ["climbing", "reading"]; // Prediction: string []
const grades = [1, 3, 2]; // Prediction: number[]
const student = { name: "Max", age: 22 }; // Prediction: { name: string; age: number }

// Step 2: TypeScript also infers types for values that are calculated from other variables. Predict these as well.

const firstHobby = hobbies[0]; // Prediction: string
const gradeCount = grades.length; // Prediction: number
const shout = city.toUpperCase(); // Prediction:string

// Step 3: These two lines look almost the same. Predict their types, then hover. Why are they different?

const language = "TypeScript"; // Prediction: string
let framework = "React"; // Prediction: string

// Step 4: This array may surprise you. Predict its type, then hover.
// Don't worry about the `|` yet: you will learn its name in the next session.

const mixed = [1, "two", 3]; // Prediction: (number | string)[]

// Step 5: Which of these lines cause an error? Write "error" or "ok" behind each line.
// Then remove the `//` of one line after the other and check your prediction. Read every error message.
// Comment the line out again afterwards.

// city = 42; // Prediction: error
// city = "Hamburg"; // Prediction: ok
// hobbies.push(3); // Prediction: error
// grades[0] = "A"; // Prediction: error
// student.age = "23"; // Prediction: error
// student.email = "max@example.com"; // Prediction: error
// language = "JavaScript"; // Prediction: error
// framework = "Vue"; // Prediction: ok
// mixed.push(true); // Prediction: error

// Step 6: Create an empty array `tags` that may only hold strings.
// Make sure that `tags.push(1)` is an error. Remove the line again afterwards.

const tags: string[] = [];

tags.push("React"); // Allowed
tags.push("TypeScript"); // Allowed

tags.push(1); // Error

// Question: Compared to `hobbies`, which part of the code did you have to add for `tags`? Why can't TypeScript infer it here?
// Answer:I had to add the type annotation : string[] to the tags variable because the array is initially empty. TypeScript cannot determine the intended element type from an empty array.

// Question: When can you leave out a type annotation, and when do you need one?
// Answer: You can leave out a type annotation when TypeScript can infer the type from the initial value.
// You need one when the type cannot be inferred, such as with empty arrays or complex types.
