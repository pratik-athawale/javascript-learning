function outerFunc() {
    const msg = 'hello';

    return  function inner() {
        console.log(msg);
    }
}

const inner = outerFunc();
inner();
