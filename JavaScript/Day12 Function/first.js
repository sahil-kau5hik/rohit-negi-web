console.log("welcome to day 12");
console.log("Topic is Function");

// function greet(){
//     console.log("inside greet function");
// }
// greet();

//parameters
// function sum(number1 , number2){
//     console.log(number1 +number2);
// }
// sum(3,4);               // argument pass      7

// function multiply(number1 , number2){
//     return (number1 * number2);
// }
// // console.log(multiply(3,4));               // 12
// let result = multiply(3,4);
// console.log(result);                         // 12

// const fun = function(){
//     console.log("inside fun function");
// }
// fun();

//arraw function
// const sum =(a,b)=>{
//     return a+b;
// }
// const sum =(a,b)=> a+b;      // 2nd way to write arrow function : agar single argument ho to bracket bhi hta to input wali
// console.log(sum(2,3));      // 5

// const sum = function(...num){
//     console.log(num);
    // array ki form me store ho gye input abb un pr operation kr skte ho

// }
// sum(2,3);                                 // [ 2, 3 ]
// sum(2,3,4);
// sum(2,3,4,5);

const obj = {
    name:"sahil",
    age:25,
    salary:10000
}

// const sum = function({name,age}){
//     console.log(name,age);
//     // sahil 25 

// }
// sum(obj);

const sum = function(obj1){
    obj.age = 18;
    console.log(obj1);
    

}
sum(obj);
console.log(obj);                  // changes in obj1 is also update in obj : means call by reference pass hoti h
