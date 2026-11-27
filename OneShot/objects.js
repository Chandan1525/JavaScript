const mySym = Symbol("Key1");

const JsUser = {
    name : "Chandan Kumar",
    roll : 274, 
    section : "CS02",
    age : 21,
    email : "chandan9a15@gmail.com",
    [mySym] : "myKey1",
    "fullName" : "Chandan Kumar Prajapati"
}

// console.log(JsUser.name);
// console.log(JsUser["roll"]);
// console.log(JsUser.fullName);
// console.log(JsUser[mySym]);
// console.log(JsUser.email);

JsUser.email = "chandan0304@gmail.com";

// console.log(JsUser.email);

// Object.freeze(JsUser); // used to freeze the object and no one can overwrite the values 

JsUser.name = "Chandan";

// console.log(JsUser.name);

JsUser.greeting = function(){
    // console.log(`Hello Everyone this is ${this.name}`);
}

console.log(JsUser.greeting());

const obj1 = {1: "a" , 2: "b"};
const obj2 = {3: "c" , 4: "d"};

// const obj3 = Object.assign(obj1,obj2); // used to add various object in sequence 

const obj3 = {...obj1,...obj2};
// console.log(obj3)


// DESTRUCTURE
const course = {
    courseName : "JavaScript",
    price : 2000,
    courseInstructor : "Chandan"
}

console.log(course.courseInstructor);
const {courseInstructor:tutor} = course; // deconstructor

console.log(tutor);