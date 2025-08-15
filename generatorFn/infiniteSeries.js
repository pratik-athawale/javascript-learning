function* infiniteSeries() {
    let i = 0;
    while (true) {
        yield i++;
    }
}

const nums = infiniteSeries();
console.log(nums.next());
console.log(nums.next());
console.log(nums.next());
console.log(nums.next());
