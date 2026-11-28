// IIFE -> Immediate Invoke Function Expression 
// used to immediate call or invoke function 
// we used IIFE to remove the polution occured by global scope variable

(function hello(){  // Named IIFE
    console.log("Hello");
})();

((userName)=> {  // Simple IIFE
    console.log(`Hello ${userName}`);
})("Chandan");

