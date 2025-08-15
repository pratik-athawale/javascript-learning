/////////////////// how to make it work properly
// function f1 ()
// {
//     btn.addEventListener('click', () => {
//         setTimeout(() => {
//           console.log('1');
//         }, 2000);
//       });
//     btn.click();
//     return true;
// }

// if (f1() == true){
//     console.log("function executed successfully");
// }
// else {
//     console.log("error occured");
// }
//-------------------------
//                          ans :
function f1() {
    return new Promise((resolve, reject) => {
      btn.addEventListener('click', () => {
        setTimeout(() => {
          console.log('1');
          resolve(true); // Resolve the Promise with true when the operation is complete
        }, 2000);
      });
  
      btn.click();
    });
  }
  
  async function main() {
    try {
      const result = await f1();
      if (result) {
        console.log("function executed successfully");
      } else {
        console.log("error occurred");
      }
    } catch (error) {
      console.log("An error occurred:", error);
    }
  }
  
  main();
  