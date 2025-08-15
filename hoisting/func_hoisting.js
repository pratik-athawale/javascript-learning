func1("hi 1");          // works 
func2("hi 2");          // error: func2 is not a func, == >var func2 is declared but not initialized

function func1(msg){
    console.log(msg);
}

var func2 = function(msg){
    console.log(msg);
}

// so basically following code will be converted to (see below)
console.log(x); 
var x = 5;      
sayHello(); 
function sayHello() {
  console.log("Hello, world!");
}
let func1 = function(){
    console.log("something1")
}
let func2 = () => {
    console.log("something2")
}
//--- following code and then executed 
var x; // Variable declaration is hoisted
function sayHello() {
  console.log("Hello, world!");
}
let func1;
let func2;

console.log(x); // x is defined, but it's not initialized, so it's "undefined"
x = 5; // Now x is initialized
sayHello(); // The function is available for invocation

func1 = function(){
    console.log("something1")
}
func2 = () => {
    console.log("something2")
}

