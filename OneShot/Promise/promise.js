const promiseOne = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log('Async task is completed');
        resolve(); // resolve function is used to connect resolve and .then such taht .then can be used
    },1000)
})

promiseOne.then(()=>{
    console.log("Promise cunsumed");
})