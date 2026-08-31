console.log("hello bachooooooooo");

//Data types 
//primitive data types 
//number, string, boolean, null, undefined, symbol, bigint

//number
let num = 20;
console.log("num")  //print num as string bcz ye  num ko string smjega
console.log(num);   //ab num ke andar jo store h usko print krega

//string
let str = "ram";
console.log("str")  //print num as string bcz ye  num ko string smjega
console.log(str);

//boolean
let bol = true;
console.log("bol");
console.log(bol);

//undefined -> jab hm sirf initialize kr dete h lakin usme kuch store nahi krte to undefined output deta h
let account;
console.log(account);  //undefined

//null
let acc = null;
console.log(acc); 
console.log(typeof acc); //object bcz it is a error in js 

//bigint
let a= 4343147836124791823749832n;  // 4343147836124791823749832n
console.log(a);

console.log(Number.MAX_SAFE_INTEGER);    // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER);    // -9007199254740991