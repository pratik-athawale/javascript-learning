let obj1 = {
    fname: "Novak",
    "lname": "Djokovic",
    arr: [2,3,5,7],
}

// console.log(obj1.fname)
// console.log(obj1.lname)
// console.log(obj1.arr)
//--------------------------------------------
let obj2 = {
    fname: "AB",
    myFunc1: () => {                        // doesn't work
        console.log(this.fname);
    },
    myFunc2: function(){                    // works 
        console.log(this.fname);
    }
}

// console.log(obj2.fname);
// console.log(obj2.myFunc1());
// console.log(obj2.myFunc2());
//-------------------------------------------------------------------------------
// ways to create objects
// 1. {}
// 2. function constructor
// 3. new Object()
// 4. class object;
// 5. Object.fromEntries
// 6. Object.create()
//-------------------------------------------------------------------------------
// 1. {}
const person = {
    name: 'Pratik',
    adr: 'abc'
}
console.log(person);

// 2. function constructor
function Person(name, address) {
    this.name = name;
    this.address = address;
}
const p1 = new Person('Pratik', 'xyz');
console.log(p1);


// 3. new Object()
const p2 = new Object();
p2.name = 'abc';
p2.adr = 'xyz';
console.log(p2);

// 4. class object
class Human {
    constructor(name, adr) {
        this.name = name;
        this.adr = adr;
    }
}
const p3 = new Human('p3', 'adr3');
console.log(p3);

// 5. Object.fromEntries
const entries = [
    ['name', 'p5'], ['age', 10]
]
const p5 = Object.fromEntries(entries);
console.log(p5);

const map = new Map([
    ['name', 'p51'], ['age', 20]
])
const p51 = Object.fromEntries(map);
console.log(p51);

// 6. Object.create()
const animal = {
    makeSound() {
        console.log(this.sound)
    }
}

const dog = Object.create(animal);
dog.name = 'dog';
dog.sound = 'bark';
console.log(dog);
dog.makeSound();






