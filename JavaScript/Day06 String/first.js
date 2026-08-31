const a = 5;
// a = 7;     ->not allowed
console.log(a);

const obj = {
    id :101,
    name : "sahil"
}

obj.id = 1001;           //  allowed because data of non premitive data types is store in heap and their address is store in stack memory which is not change
console.log(obj);

let obj2 = {
    id:102,
    name:"aarav"
}

//obj = obj2;            // not allowed due to not address of obj is alter and which is not allowed due to const datatypes


// strings in javaScript

let str1 = "hello coder Army kase ho!";
let str2 = ' main to bdiya huu';
let str3 = `phir sahi h`;

let price = 100;

console.log(`price of tomato is ${price}`);    // better approach
console.log("price of tomato is",price);

let x = 10;
let y = 20;
console.log("value of x is ",x,"value of y is",y);
console.log(`value of x is ${x} , value of y is ${y}`);     // better approach

//string concatenate
let str4 = str1 + str2;
console.log(str4);
console.log(str4.length);

//print "hello coder army"
console.log('"hello coder army"');
console.log(`"hello coder army"`);

//print 'hello coder army'
console.log("'hello coder army'");
console.log(`'hello coder army'`);

//  \n -> newline character hain 
//  \  -> escape character : ye iske aage jo special character use hua h usse simple print he krva deta h 

let special = "rohitr";
console.log(special[0]);                 // r
console.log(special.charAt(0));          // r
console.log(special.indexOf(2));         // -1
// console.log(special.includes(i));        //

//replace some part of a string
console.log(special.replace('r','m'));    // mohitr
console.log(special.replaceAll('r','m'));   //mohitm

// slice -> it can negative value also but substring not take negative value as input
console.log(special.slice(0,3));            //roh
console.log(special.substring(0,3));            //roh

console.log(special.toUpperCase());           //ROHITR


// string to array
let sp = 'money, hunny, sunny, funny';
console.log(sp.split(","));                  // [ 'money', ' hunny', ' sunny', ' funny' ]
console.log(sp.split(", "));                 // [ 'money', 'hunny', 'sunny', 'funny' ]

//remove starting and ending space from a string
let sp2 = "     happy rahul     ";
console.log(sp2.trim());                   // "happy rahul"
console.log(sp2.trimStart());              // "happy rahul     "
console.log(sp2.trimEnd());                // "     happy rahul"


//new way to create string
let latestString = new String("hello coder army");
console.log(latestString);                           // [String: 'hello coder army']

console.log(typeof latestString);                    // object