console.log("js is running");



// Question 1
// Destructure the first and second values.

// const fruits = ["Apple", "Banana", "Orange"];
// const [one,two] = fruits
// console.log(one,two)



// Question 2
// Skip the second element.


// const colors = ["Red", "Green", "Blue"];
// const [one,,three] = colors
// console.log(one,three);



// Question 3
// Store the remaining values in another array.

// const numbers = [10, 20, 30, 40, 50];
// const [ten,...other] = numbers
// console.log(ten, other);




// Question 4
// Swap two variables using destructuring.

// let a = 5;
// let b = 10;

// [a, b] = [b, a]
// console.log(a, b);




// Question 5
// Give default values.

// const names = ["Ali"];
// const devalue = [0, 1].map(index => names[index] || "Shahzaib")
// console.log(devalue[0]);
// console.log(devalue[1]);




// Question 6
// Nested array destructuring.

// const data = ["HTML", ["CSS", "JavaScript"]];
// const [c1, c2] = data
// console.log(c1,c2);



// Question 7
// Destructure all values.

// const marks = [80, 90, 95];
// const calculate = [...marks]
// console.log(calculate);



// Question 8
// Destructure name and age.

// const user = {

// name: "Hasan",
// age: 23,
// city: "Lahore"

// };


// const {name, age} = user
// console.log(name, age);



// Question 9
// Rename variables.

// const student = {

// name: "Ayesha",
// class: "10th"

// }

// const {studentname = "Maheen", studentclass = "11th"} = student
// console.log(studentname, studentclass);



// Question 10
// Use default value.

// const employee = {

// name: "Ahmed"

// };

// const {name, salary = 50000} = employee
// console.log(name, salary);




// Question 11
// Nested object destructuring.

// const person = {

// name: "Ali",
// address: {
// city: "Karachi",
// country: "Pakistan"

// }
// };

// const {address} = person
// console.log(address);




// Question 12
// Destructure everything.

// const product = {

// title: "Laptop",
// price: 80000,
// brand: "Dell"

// };
// const {...all} = product
// console.log(all);



// Question 13
// Extract only email.

// const account = {

// username: "coder123",
// email: "coder@gmail.com",
// password: "12345"

// };

// const {email, ...other } = account
// console.log(email,);



// Question 14
// Combine object and array destructuring.

// const company = {

// employees: ["Ali", "Ahmed", "Sara"]

// };

// const {employees : [a1, a2, a3]} = company
// console.log(a1, a2, a3);



// Question 15
// Collect remaining values.

// const numbers = [1,2,3,4,5];

// const [num1, num2 ,...othernum] = numbers
// console.log(num1, num2, othernum);


// Question 16
// Collect remaining object properties.

// const user = {

// name: "Hasan",
// age: 22,
// city: "Lahore",
// country: "Pakistan"

// };
// const {name, ...remaining} = user
// console.log(name, remaining);


// Question 17
// Create a function using Rest Parameters.

// Example
// sum(10,20,30,40);

// function sum(...numbers) {
//   return numbers.reduce((total, current) => total + current, 0);
// }
// console.log(sum(10, 20, 30, 40)); 
// console.log(sum(5, 15));         
// console.log(sum());              



// Question 18
// Merge two arrays.
// const frontend = ["HTML", "CSS"];

// const backend = ["Node", "MongoDB"];

// const merge = [frontend + backend]
// console.log(merge);


// Question 19
// Copy an array.

// const fruits = ["Apple","Banana","Orange"];

// Create a new copy using the spread operator.
// const fruits2 = [...fruits]
// console.log(fruits2);



// Question 20
// Merge two objects.

// const user = {
// name: "Hasan"

// };

// const details = {
// age: 22,
// city: "Lahore"

// };


// const merge = {...user , ...details}
// console.log(merge);




















 




