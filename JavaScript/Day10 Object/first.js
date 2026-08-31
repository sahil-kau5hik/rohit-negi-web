console.log("welcome in object lecture ");

// create an object
const obj = {
    name: "sahil",
    account_balance : 420,           // agar ham key ki value number dege tb bhi vo as a string save hoga
    gender: "Male",
    age:20,
    2:50
}
// null and undefined ko bhi as a key hm store krva skte h

//accessing an value of an object
// console.log(obj.name);
// console.log(obj["name"]);
// console.log(obj[2]);             // agar key ki value number h to usko ase bhi access kr skte h

// agar object ki key me sare number store h to vo array ki trah hi dekhega , isliye array ka type bhi object hi aata h
const o = {
    0:10,
    1:20,
    2:30
}
//console.log(o);                // { '0': 10, '1': 20, '2': 30 }  -> key as index and value as element
let arr = [10,20,30];          // internal implementation of this array const arr = {0:10,1:20,2:30,length:3}
//same accessing
// console.log(arr[0], o[0]);           // 10 10
// console.log(arr[1], o[1]);           // 20 20
// console.log(arr.length, o.name);     // name key h nahi phir bhi access to asse he krege 
// length ke liye function la use kyu nahi krte -> kyuki vo as a key value store hote h object me
 
//another way to create an object
const ob = new Object();
//add 
ob.name ="Sahil";
ob.age = 20;
ob.gender = "Male";
console.log(ob);                        // { name: 'Sahil', age: 20, gender: 'Male' }
// delete 
delete ob.age;
console.log(ob);                       // { name: 'Sahil', gender: 'Male' }
// Modify
// -> modify me agar vo key value exist krta h to usse update kr dega and if not exist create an new key value of given data
ob.name = "aarav";
console.log(ob);                      // { name: 'aarav', gender: 'Male' }
ob.account_balance = 420;
console.log(ob);                       // { name: 'aarav', gender: 'Male', account_balance: 420 }

// third way to create object -> class method
// class people {
//     constructor(n,a, g){
//         this.name = n,
//         this.age = a,
//         this.gender = g
//     }
// }
// let p1 = new people("sahil",20,"Male");
// let p2 = new people("mohit",25,"Male");
// console.log(p1);                               // people { name: 'sahil', age: 20, gender: 'Male' }
// console.log(p2);                               // people { name: 'mohit', age: 25, gender: 'Male' }

// if we  need all keys of an onject in the form of array
let array = Object.keys(ob);
console.log(array);                                // [ 'name', 'gender', 'account_balance' ]

// if we  need all values of an onject in the form of array
let arra = Object.values(ob);
console.log(arra);                                   // [ 'aarav', 'Male', 420 ]

// if we require both in the form of array 
let arr2 = Object.entries(ob);
console.log(arr2);                                  // [[ 'name', 'aarav' ],[ 'gender', 'Male' ],[ 'account_balance', 420 ]]

// assign use case -> it create an copy , if we change in obj4 not change in obj2 or obj3
const obj2 = {a:1,b:2};
const obj3 = {c:3,d:4};
const obj4 = Object.assign({},obj2,obj3);          // {} -> because starting me source object dete h jisme store krane h
console.log(obj4);                                 // { a: 1, b: 2, c: 3, d: 4 }

// spread operation : {{a:1,b:2},{c:3,d:4};}  -> {a: 1, b: 2, c: 3, d: 4}
const obj5 = {...obj2,...obj3};
console.log(obj5);                                 // { a: 1, b: 2, c: 3, d: 4 }
