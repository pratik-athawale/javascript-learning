const animal = {
    eats: true,
    walk() {
        console.log('animal walks');
    }
}

const dog = Object.create(animal);
console.log(dog.__proto__ === animal);
console.log(dog);
console.log(dog.eats);
console.log(dog.walk());

Object.prototype.b = 2; // prototype chain

console.log(dog.b);
