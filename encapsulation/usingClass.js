class Person {

    #name;

    constructor(name) {
        this.#name = name;
    }

    getName() {
        return this.#name;
    }

    setName(name) {
        this.#name = name;
    }
}

const p1 = new Person('Pratik');
console.log(p1.getName());
