function Person(name) {
    this.name = name;
}

Person.prototype.greet = function() {
    console.log(`Hello, my name is ${this.name}`);
};



const p1 = new Person('Pallavi');
const p2 = new Person('Pratik');

console.log(p1.greet());
console.log(p2.greet());
console.log(p1.__proto__ == p2.__proto__);
