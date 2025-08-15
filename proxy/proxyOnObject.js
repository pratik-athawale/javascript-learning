const target = {
    name: 'Pallavi',
    address: 'Pune',
    age: 30
}

const handler = {
    get: (target, prop) => {
        return (prop in target) ? target[prop] : 'property does not exist';
    },

    set: (target, prop, value) => {
        if (prop === 'age') {
            if (value > 0 && value < 200)
                target.age = value;
        }
        else if (prop in target) {
            target[prop] = value;
        }
        else {
            return false;
        }
        return true;
    }
}

const personProxy = new Proxy(target, handler);
console.log(personProxy.address);
personProxy.age = 25;
console.log(personProxy.age);
