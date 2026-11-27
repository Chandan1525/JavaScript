const user = {
    userName : "Chandan Kumar",
    roll : 2405274,

    welcomeMessage : function(){
        console.log(`${this.userName} , weclcome user`);
        console.log(this);
    }
}
// user.welcomeMessage();
// user.userName="Sam";  // change the context of the userName 
// user.welcomeMessage();  
// console.log(this); // shows the empty object =

// function hello(){
//     let name = "Chandan Kumar";
//     console.log(this.userName); // this is used inside objects 
// }

// hello();

const hello1 = function(){
    let user = "Chandan";
    console.log(`Hello ${this.user}`);
}

hello1();

const hello2 = () => {    // the difference between arrow function and normal function is we don't use function word rather than we use => 
    let user = "Chandan";
    console.log(`Hello ${this.user}`);
}

hello2();

const sumOfTwo = (num1,num2) => {
    return num1+num2;
}

console.log(sumOfTwo(7,8));