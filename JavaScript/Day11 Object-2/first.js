console.log("welcome to day 11");

// spread operator -> it is used to spread values from object or destructure them 

// const obj1 = {
//     a:1,
//     b:2
// }
// console.log(obj1);

//shallow copy -> point to same reference
// const obj2 = obj1;
// obj2.a = 3;
// console.log(obj1);                        // { a: 3, b: 2 }  -> change in obj1 value

//deep copy -> create a new copy of data 
// const obj3 = structuredClone(obj1);
// obj3.a = 5;
// console.log(obj1);                       // { a: 1, b: 2 }  -> no change in obj1 value

//nested object
// const people = {
//     name:"sahil",
//     age:20,
//     address:{
//         pincode:127035,
//         city:"hansi"
//     }
// }
//access values in nested object
// console.log(people.name);                                 // sahil
// console.log(people.address.city);                         // hansi

// const people2 = Object.assign({},people);
// people2.address.city = "hisar";
// console.log(people.address.city);                         // hisar -> changed 
// people2.name = "vikash";
// console.log(people.name);                                // sahil   -> not change
// -> nested object me assign shallow copy create krta h nested ke bahar same deep copy create krta h
// eg. address wale part ki shallow copy and iske alava part ki deep copy create hoge
// note : is chij se bchne ke liye structuredclone ka use krte h jisse deep copy he create hohe always

// H.W -> freeze and seal method


// Destructuring of object
// const obj = {
//     id:101,
//     name:"sahil",
//     balance:420,
//     age:25,
// } 
// const {id,name } = obj;
// console.log(id,name);                     // 101 sahil
// const {id:user_id,name:user_name } = obj;
// console.log(user_id,user_name);              // 101 sahil
// const {id,name,...obj6} = obj;               // -> yaha (...obj6) ko rest operator kahte h jo bilkul last me likha jaha h to store remaining data
// console.log(id,name);                        // 101 sahil
// console.log(obj6);                           // { balance: 420, age: 25 }
// Destructuring of nested object
// const obj = {
//     id:101,
//     name:"sahil",
//     arr:[1,2,3],
//     greet:function(){
//         console.log("hello coder army");
//     },
//     address:{
//         pincode:127035,
//         city:"hisar"
//     }
// }
// obj.greet(); 
// const{address:{pincode}} = obj;
// console.log(pincode);                     // 127035
// const{arr:[first]} = obj;
// console.log(first);                         // 1


// Destructuring in array 
// let array = [1,2,3,4,5];
// const [first,second,,third] = array;
// const [first,second,...third] = array;
// console.log(first,second,third);                // 1 2 [ 3, 4, 5 ]

