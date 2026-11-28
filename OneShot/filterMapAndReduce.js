const arr = ["Hello","Hii","Hola","Bye"];

const values = arr.forEach( (val)=>{   // never returns a value also after writing return keyword
    // console.log(val);
} )

// console.log(values);

const myNums = [1,2,3,4,5,6,7,8,9,10];
// const newNums = myNums.filter( (num) => num>5 )  // filter used to return the output

const newNums = myNums.filter((num)=>{
    return num>5
})

// console.log(newNums);


// USE OF MAPS

const myNumbers = [1,2,3,4,5,6,7,8,9,10];

// const Number = myNumbers.map((nums)=>{
//     return nums+10;
// })

// CHAINING

// filter - > check condition

const Number = myNumbers.map((nums)=> nums*10).map((nums)=> nums+1).filter((nums)=> nums>40);

console.log(Number);


// REDUSE

const myNums1 = [1, 2, 3]

const myTotal = myNums1.reduce (function (acc, currval) {
console. log(`acc: ${acc} and currval: ${currval} `);
return acc + currval
}, 0)

console. log (myTotal) ;