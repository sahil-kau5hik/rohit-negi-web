/*
//non-primitive data types
//array, object, function

//array : store at continuous memory location and different data types in one variable such as number, string , boolean etc.
let arr = [2,"ram"];
console.log(arr);
console.log(typeof arr);   // object

//object : data store in key value pairs
let obj = {
    name : "sahil",
    roll_no : 19,
    age : 20
}
console.log(obj);
console.log(typeof obj);    //object

//function 
let fun = function(){
    console.log("function called ")
}

console.log(fun);     // function

// Type-Casting 

//string to number : possible if it is already number and store in string form
let str = "100";
let num = Number(str);
console.log(typeof str);  //string
console.log(typeof num);  //number

let str1 = "100xs";
let num1 = Number(str1);
console.log(typeof str1);  //string
console.log(typeof num1);  //number
console.log(num1);         //NaN -> not a number


//boolean to number 
let bl = true;
let num2 = Number(bl);
console.log(typeof num2);  // number
console.log(num2);         // 1

//null
let x = null;
console.log(Number(x));   // 0

//undefined
let y;
console.log(Number(y));   //NaN

                                                  // string ke andar conversion 

//number
let m = 20;
console.log(String(m));           // "20"
console.log(typeof String(m));    // string

//boolean
let am = true;
console.log(String(am));            // "true"
console.log(typeof String(am));     //string

                            // boolean me comversion

let pt = "";
console.log(Boolean(pt));          //false
console.log(typeof Boolean(pt));   //boolean

*/

// operators in js

//Arithmetic -> +,-,*,/,++,--  ; preincrement ++a, postincrement a++, predecrement --a, postdecrement a--
// divide , multiplication , add , subtract -> left to right
// modulus operator -> give reminder 

// assignment -> =, +=, -=, *=, /=, %= 
// eg. a = a + 10  -> a += 10; 
