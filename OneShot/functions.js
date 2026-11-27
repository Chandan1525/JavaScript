function sumOfTwoNUmbers(number1,number2){ // here number 1 and number 2 is paramaters 
    // console.log(number1+number2);
}

sumOfTwoNUmbers(2,4) // here 2 and 4 are argumnets 

function add(num1,num2){
    let result = num1+num2;
    return result;
    console.log("Hello") // never execute bucause after return every line of code treminates 
}

const result = add(2,3);
// console.log("result : ",result);



function userLoggedIn(userName = "Chand"){ // if not given any argument then by default Chand
    if(!userName){ 
        console.log("user is not defined");
        return;
    }
    return `${userName} logged in !!`
}
// console.log(userLoggedIn("Chandan"));    
// console.log(userLoggedIn(""));
// console.log(userLoggedIn());




function calculateCartPrice(val2, val3 ,...val1){ // ... used to spread and join the element in array in this case we are collecting element in the array // in this case val2 and val3 is taking the 1st 2 element i.e : 200 and 300 
    return val1;
}

// console.log(calculateCartPrice(200,300,400,5000));

// Handle objects in function 

const user = {
    userName : "Chandan Kumar",
    age : 21
}

function handleObject(anyObject){
    return `The user name is ${anyObject.userName} , the age of the user is ${anyObject.age}`
}

console.log(handleObject(user));