
// Question 3: Implement once() Function (Closures)
// Problem Statement

// Write a JavaScript function once(fn) that ensures a given function can be executed only once, regardless of how many times it is called.

// Once the function has been executed for the first time, all subsequent calls should have no effect.

// Expected Behavior
// function greet() {
//   console.log("Hello");
// }

// const greetOnce = once(greet);

// greetOnce(); // Hello
// greetOnce(); // no output
// greetOnce(); // no output

// Requirements

// You must use a closure to track execution state.

// The original function should execute only once.

// Do not use global variables.

// Extra calls should do nothing.

// 🚫 Do NOT modify the original function.

// Constraints

// Use plain JavaScript.

// Do not use external libraries.

// Keep the implementation clean and readable.

//Question 3 Solution:
function once(fn){
    let called = false;

    return function(){
        if(!called){
            called=true;
            fn();
        }
    };
}

function greet() {
  console.log("Hello.");
}

const greetOnce = once(greet);

greetOnce();
greetOnce();
greetOnce();

console.log(x);
let x =10;