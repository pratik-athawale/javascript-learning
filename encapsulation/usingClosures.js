function person() {
    let name = 'Pratik';

    return {
        getName() {
            return name;
        },
        setName(newName) {
            name = newName;
        }
    }
}

const p1 = person();
console.log(p1.getName());
p1.setName('pratik');
console.log(p1.getName());
