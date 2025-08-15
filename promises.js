function boilWater() {
    return new Promise((resolve, reject) => {
      console.log("boiling process started");
      setTimeout(() => {
        console.log("we have boiling water");
        resolve("boilWater resolved");
      }, 1000);
    });
  }
  
  function mixElements() {
    return new Promise((resolve, reject) => {
      console.log("mixing elements");
      setTimeout(() => {
        console.log("elements mixed in boiling water");
        resolve("mixElements resolve");
      }, 1000);
    });
  }
  
  function mixMilk() {
    return new Promise((resolve, reject) => {
      console.log("mixing Milk");
      setTimeout(() => {
        console.log("milk mixed in boiling water");
        resolve("mixMilk resolved");
      }, 1000);
    });
  }

  function serveTea() {
    return new Promise((resolve, reject) => {
      console.log("Serving tea started");
      setTimeout(() => {
        console.log("Tea Served successfully");
        resolve("serveTea resolved");
      }, 1000);
    });
  }
  // boilWater()
  // .then(() => {
  //   return mixElements();
  // })
  // .then(() => {
  //   return mixMilk();
  // })
  // .then(() => {
  //   return serveTea();
  // })