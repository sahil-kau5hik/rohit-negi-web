// conditional statementes and loops

//if-else
// const age = 19;
// if(age<18){
//     console.log("not eligible for voting");
// }
// else{
//     console.log("eligible for voting")
// }

//if else-if
// if(age<18){
//     console.log("kid");
// }
// else if(age>45){
//     console.log("old");
// }
// else{
//     console.log("adult")
// }

//multiple condition : switch -> strict comparision (===)
// switch(new Date().getDay()){
//     case 0 :
//         console.log("sunday")
//         break;
    
//     case 1 :
//         console.log("monday")
//         break;

//     case 2 :
//         console.log("tuesday")
//         break;
        
//     case 3 :
//         console.log("wednesday")
//         break;

//     case 4 :
//         console.log("thursday")
//         break;

//     case 5 :
//         console.log("friday")
//         break;

//     case 6 :
//         console.log("saturday")
//         break;

//     default:
//         console.log("enter valid input")
//         break;
// }

//for loop
// for(let i = 0;i<5;i++){
//     console.log(i);
// }
//nested for loop
// for(let i = 0;i<5;i++){
//     for(let j = 0;j<6;j++){
//         console.log(j);
//     }
// }

//global scope , local scope(function scope) , block scope
//global -> define in main file and used everywhere
//local scope -> define in function and used only inside the function
// block scope -> curly bracket ke bahar us variable ko use nahi kr skte jaha vo define hua h 

/*
=> var , let , const

var -> is dangerous because it define again and again and change their value which affect the original value and that variable
eg.  var a = 10; var a = 20;   -> is allowed
-> isme value declare se pehle he print kr pa rahe h besk vo undefined de raha ho
   baki sb me asa nahi kr skte error dega

let -> define ek baar kr skte h only , value change kr skte h need ke according
eg. let a=10; a = 20; -> is possible 

const -> define only once and cannt change their value again 
eg. const a=10; (a=20)->give error

*/

/*
greet();
function greet(){
    console.log("inside greet ");    
}
//  -> is type ke function me hm define se pehle call kr skte h 

meet();
const meet = function(){
    console.log("inside meet");
}
//  -> is type ke function me hm define se pehle call nahi kr skte h, error dega

*/

// while loop 
// let i = 1;
// while(i<6){
//     console.log(i);
//     i++;
// }

// const obj = {
//     name:"sahil",
//     age:20,
//     amount:500,
//     city:"hansi"
// }
// const key = Object.keys(obj);
// for(let i = 0; i < key.length;i++){
//     console.log(obj[key[i]]);
// }