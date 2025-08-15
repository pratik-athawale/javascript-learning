function* greet() {
    const name = yield 'Hi whats your name';
    yield 'hello ' + name;
}

const greeter = greet();
console.log(greeter.next());
console.log(greeter.next('Pratik'));
console.log(greeter.next());
