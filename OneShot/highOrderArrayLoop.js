// for of loop

const arr = ["Hello","Hii","Hola","Bye"];

for (const i of arr) {
    // console.log(i);
}

const greet = "Good Morning";

for (const i of greet) {
    // console.log(i);
}


// MAPS

const map = new Map();
map.set("JH","Jharkhand");
map.set("BR","Bihar");
map.set("UP","Utter Pradesh");
map.set("DL","Delhi");
map.set("JH","Jharkhand"); // map only consist of unique element 

for (const [key,value] of map) {       // used to destructure the mapped array 
    // console.log(key, "=>" ,value);
}

const games = {
    game1 : "GTA",
    game2 : "RDR",
    game3 : "Valo"
}

// for (const [key,value] of games) {   //for of cannot be worked with objects 
    // console.log(key, "=>" ,value);
// }


//FOR IN LOOP


const language = {
    cpp : "C++",
    js : "JavaScript",
    py : "Python"
}

for (const i in language) {
    // console.log(language[i]);
}

for (const i in games) {
    // console.log(i);
}

for (const key in arr) { // for in loop used to print the keys of array or object
    // console.log(arr[key]);
}


// FOR EACH 

const subject = ["SE" , "DAA" , "DMDW" , "DOS" , "EE"];

subject.forEach( function (i) {     // named function 
    // console.log(i);
} )

subject.forEach( (val)=> {  // arrow function
    // console.log(val);
} )

subject.forEach( (val,index,arr)=> {  // arrow function  
    // console.log(val,index,arr);  // we can print value , index of the values , array 
} )


const coding = [
    {
        User1: "Chandan",
        Language : "JavaScript"
    },
    {
        User2: "Sam",
        Language : "C++"
    },
    {
        USer3: "Raj",
        Language : "Python"
    }
]

coding.forEach( (item) => {
    console.log(item.Language);
} )