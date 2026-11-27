// IIFE -> Immediate Invoke Function Expression 
// used to immediate call or invoke function 
// we used IIFE to remove the polution occured by global scope variable

(function hello(){  // Named IIFE
    console.log("Hello");
})();

((userName)=> {  // Simple IIFE
    console.log(`Hello ${userName}`);
})("Chandan");


let arr = ['hello','hii','bye'];
for(let i=0 ; i< arr.length; i++){
    console.log(arr[i]);
}