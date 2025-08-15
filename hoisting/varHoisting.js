// console.log(x);

console.log("y : " + y);
let y = 3;


// In summary, while var declarations are hoisted and initialized with undefined, let and const 
// declarations are hoisted but remain in the temporal dead zone until the actual declaration
//  is reached in the code, at which point they are initialized. This distinction is one of the 
//  key differences between var, let, and const in JavaScript.

// console.log(x); // Outputs "undefined" (declaration is hoisted)
// var x = 5;      // Initialization

// console.log(y); // ReferenceError: Cannot access 'y' before initialization
// let y = 10;
