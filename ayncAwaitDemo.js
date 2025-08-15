function boilWater(){
    return new Promise((resolve, reject) => {
        console.log("boiling process started 1");
        setTimeout(()=> {
            console.log("we have boiling water 1");
            resolve();
        }, 1000)
    })
  }
  
  function mixElements() {
    return new Promise((resolve, reject) => {
      console.log("mixing elements 2");
      setTimeout(() => {
        console.log("elements mixed in boiling water 2");
        resolve("mixElements resolve");
      }, 1000);
    });
  }
  
  function mixMilk() {
    return new Promise((resolve, reject) => {
      console.log("mixing Milk 3");
      setTimeout(() => {
        console.log("milk mixed in boiling water 3");
        resolve("mixMilk resolved ");
      }, 1000);
    });
  }
  
  function serveTea() {
    return new Promise((resolve, reject) => {
      console.log("Serving tea started 4");
      setTimeout(() => {
        console.log("Tea Served successfully 4");
        resolve("serveTea resolved");
      }, 1000);
    });
  }
  async function makeTea(){
    await boilWater();
    console.log("hi");
    // await mixElements();
    // await mixMilk();
    // await serveTea();
  }
  
 makeTea();