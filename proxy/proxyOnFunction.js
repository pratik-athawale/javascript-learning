function sum(a, b) {
    return a + b;
}

const sumHandler = {
    apply: (target, thisArg, args) => {
        return target(...args);
    }
}

const sumProxy = new Proxy(sum, sumHandler);
console.log(sumProxy(1, 3));
