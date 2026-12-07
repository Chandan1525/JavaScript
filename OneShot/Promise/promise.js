const promiseOne = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log('Async task is completed');
        resolve(); // resolve function is used to connect resolve and .then such taht .then can be used
    },1000)
})

promiseOne.then(()=>{ // resolve=.then
    console.log("Promise cunsumed");
})

// ANOTHER way without holding it into variable

new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log('Async 2 task is completed');
        resolve(); // resolve function is used to connect resolve and .then such taht .then can be used
    },1000)
}).then(()=>{
    console.log("Promise resolved ")
})

const promiseThree = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve({userName:'Chandan', email:'chandan9a15@gmail.com'})
    },1000)
})

promiseThree.then((user)=>{
    console.log(user);
})

const promiseFour = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let error = false;
        if(!error){
            resolve({userName:'Chandan', email:'chandan11@gmail.com'});
        }
        else{
            reject('ERROR Occur');
        }
    },10000)
})

promiseFour
.then((user)=>{
    console.log(user);
    return user.userName;
}).then((userName)=>{
    console.log(userName);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("The promise is either resolve or reject")
})

const promiseFive = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let error = true;
        if(!error){
            resolve({userName:'Chandan', email:'chandan11@gmail.com'});
        }
        else{
            reject('ERROR Occur in JavaScript');
        }
    },100)
})

async function consumePromiseFive() {
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

async function getAllUser() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error:",error);
    }
}

getAllUser();