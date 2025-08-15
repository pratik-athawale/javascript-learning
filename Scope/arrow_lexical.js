function regularFunction() {
    console.log("Regular function this: ", this);
  }
  
  const arrowFunction = () => {
    console.log("Arrow function this: ", this);
  };
  
  const obj = {
    name: "John",
    regularFunction: regularFunction,
    arrowFunction: arrowFunction,
  };
  
  regularFunction();       // "Regular function this" is the global object (e.g., window in a browser).
  arrowFunction();         // "Arrow function this" is also the global object.
  
  obj.regularFunction();   // "Regular function this" is the 'obj' object.
  obj.arrowFunction();     // "Arrow function this" is the global object, not 'obj'.
  