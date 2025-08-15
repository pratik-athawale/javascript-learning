// spread operator
let a1 = [2,4,6];
let a2 = [3, ...a1];
console.log(a2);

const numbers = [1, 2, 3, 4, 5, 6];
const [one, two, ...rest] = numbers;
console.log(one);
console.log(two);
console.log(rest);

