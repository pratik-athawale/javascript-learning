                /*      
// problem : we want bath to execute only after boilwater
function boilWater(){
    console.log("water is boiling");
    setTimeout(() => {
        console.log("water is boiled");
    }, 2000);
}

function bath(){
    console.log("u can bath now");
}

boilWater();
bath();
//                */
//-------------------------------------------------
                /* solution1 : callbacks
function boilWater(bath){
    console.log("water is boiling");
    setTimeout(() => {
        console.log("water is boiled");
        bath();
    }, 2000);
}

function bath(){
    console.log("u can bath now");
}

boilWater(bath);
//                */
//-------------------------------------------------
                /* error trying promise 
function boilWater(){
    console.log("water is boiling");
    setTimeout(() => {
        console.log("water is boiled");
    }, 2000);
}

function bath(){
    console.log("u can bath now");
}

// this doesn't work because promise is resolved 
// before boilWater is completely executed
let myPromise = new Promise((resolve, reject) => {
    boilWater();    
    resolve("boilWater resolved");
})

myPromise.then(() => {
    console.log("btah now");
});
                */
//-------------------------------------------------
                /* solution2 : promise
function boilWater() {
    return new Promise((resolve, reject) => {
        console.log("water is boiling");
        setTimeout(() => {
            console.log("water is boiled");
            resolve("promise resolved");
        }, 2000);
    });
}



function bath(){
    console.log("u can bath now");
}

boilWater().then((msg) => {
    console.log(msg);
    bath();
});
//                */
//-------------------------------------------------
                // /* solution3 : aync await 
function boilWater() {
    return new Promise((resolve, reject) => {
        console.log("water is boiling");
        setTimeout(() => {
            console.log("water is boiled");
            resolve("promise resolved");
        }, 2000);
    });
}

function bath(){
    console.log("u can bath now");
}

async function driver(){
    await boilWater();
    bath();
}

driver();
//                  */
//-------------------------------------------------
 
