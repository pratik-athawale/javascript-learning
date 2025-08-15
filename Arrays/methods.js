const nums = [1, 2, 3, 4, 3];

// console.log(nums.includes(3));
// console.log(nums.indexOf(3));
// console.log(nums.push(10));
// console.log(nums.pop());
// console.log(nums.shift());
// console.log(nums.unshift(0));

console.log(nums.map(num => num * 2));
console.log(nums.filter(num => num % 2 === 0));
// console.log(nums.reduce());

console.log(nums.find(x => x === 4));
console.log(nums.findIndex(x => x === 3));
console.log(nums.indexOf(3));
console.log(nums.lastIndexOf(3));
console.log(nums.sort(), nums);
console.log(nums.reverse(), nums);
console.log(nums.concat([9, 8]));
console.log(nums);
console.log(nums.slice(0, 3));
