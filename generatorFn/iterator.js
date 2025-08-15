function* colors() {
    yield 'red';
    yield 'green';
    yield 'blue';
}

for (const color of colors()) {
    console.log(color);
}
