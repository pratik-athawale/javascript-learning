myForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let d1 = document.forms['myForm']['date'].valueAsDate;
    console.log('form submitted');
    console.log(d1);
    console.log(typeof d1);

    let d2 = new Date();
    // d2.setDate(d2.getDate() + 7);
    console.log(d2);

    console.log(d1.getDate() == d2.getDate());
})
let solid = false;
favId.addEventListener('click', () => {
    console.log(favId.src);
    if (solid){
        favId.src = "../star-regular.svg" 
        solid = false;
    }
    else {
        favId.src = "../star-solid.svg";
        solid = true;
    }
})

