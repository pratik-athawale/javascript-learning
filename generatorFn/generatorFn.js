function* generatorFn() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = generatorFn();
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
