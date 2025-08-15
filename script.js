

function boilWater(callback) {
    console.log("The boiling Process is started 1");
    setTimeout( function(){
        console.log("boiling water is ready");
        callback();
    }, 1000)
}
function mixElement(callback) {
    console.log("started the process of mixing the elements 2");
    setTimeout( function(){
        console.log("elements are mixed");
        callback();
    }, 1000)
}
function mixMilk() {
    console.log("started the process of mixing the milk 3");
    setTimeout( function(){
        console.log("milk is mixed");
        // callback();
    }, 1000)
}

function serveTea() {
    console.log("started the process of serving a tea");
    setTimeout( function(){
        console.log("tea served successfully");
    }, 1000)
}


// boilWater(() => {
//     mixElement(() => {
//         mixMilk();
//     });
// })

// boilWater(() => {
//     mixElement(() =>{
//         mixMilk(() => {
//             serveTea();
//         })
//     })
// });

// boilWater(() => {
//     mixElement(() =>{
//         mixMilk(serveTea)
//     })
// });

// console.log("js file");

// we need to provide func def in paramter in case of callbacks like f1(f2) not f1(f2()) but if f2 is also needs callback then we cant do f1(f2(f3)) as now f2 becomes function call so pass arrow function to f1 which just calls f2 
// f1(() => {
//     f2(f3);
// })


