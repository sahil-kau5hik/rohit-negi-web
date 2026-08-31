// this keyword in javascript is a special keyword thet refers to the content in which the current code is abeing executed .
// its value depends on how the function where this is called .

// let, const -> global scope ka part nahi h
// var global scope ka part h

// 1. global context (outside any function )
// in browser : window 
// in node.js modules exports object

// 2. inside a function 
// i: (non-strict mode)
// when this is used inside a regular function , it refers to the global object 
//ii. strict mode 
// this will be undefined inside a function 

// "use strict" -> is used after ecma 6 version which tells the strict rules to write js

// a = 10;    
// console.log(a);     
// we not defined what is ,it is var, let or const .but print vlaue of a in non-strict mode and give error in strict mode

// 3. inside a method (object context)
// when this is used inside an object method , it refers to the object that owns the method.


// const obj = {
//     name: "rohit", 
//     age:20,
//     greet: function(){
//         console.log(this.name);
//     }
// };

// obj.greet();

// Arrow function dont have their own this
// instead they inherit this from the surrounding ( lexical) scope.

// const obj = {
//     name: "rohit", 
//     age:20,
//     greet: () => console.log(this)
// };

// obj.greet();                    // {}
// arrow function ka koe this nahi h vo apne surrounding se lega and uske surrounding me global scope h to vo global ko point krega


const obj = {
    name: "rohit", 
    age:20,
    greet: function(){
        let ab = () => console.log(this);
        ab();
    }
};

obj.greet();
// ab bhi arrow function ka this nahi h vo surroundind wale se lega matlab greet function se
// and greet function ka this obj ko point krta h to abb arrow function bhi obj ko point krega