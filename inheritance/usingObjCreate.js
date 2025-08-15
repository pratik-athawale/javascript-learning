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



const person = {
    getAge() {
        return new Date().getFullYear() - this.birthYear;
    },

    init(name, birthYear) {
        this.name = name;
        this.birthYear = birthYear;
    }
}

const p1 = Object.create(person);
p1.init('p1', 2000);
console.log('\n', p1);
console.log(p1.getAge());
