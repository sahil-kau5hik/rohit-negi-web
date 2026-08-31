const user1 = {
    name:"sahil",
    age:20
}

const user2 = {
    amount:420,
    id:101
}

// user2.__proto__ = user1;            // abb user2 , user1 ki property ko bhi use kr skta h
// console.log(user2.name);            // sahil
// user1.__proto__ = user2;
// console.log(user1.id);               // abb use nahi kr skta bcz pehle jo initialize hua uske property ko koe or use kr skta h vo khud use nahi kr skta

let arr = [1,2,3,4,5];
console.log(arr.__proto__ == Array.prototype);                         // true
console.log(arr.__proto__.__proto__ == Object.prototype);              // true
console.log(arr.__proto__.__proto__.__proto__ == null);                // true