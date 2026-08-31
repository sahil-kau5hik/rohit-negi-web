let a = 5;
let b = a;
b = 30;
console.log(a);   // 5
console.log(b);   // 30

//primitive and non-primitive data types 
//primitive -> Immutable
//non-primitive  -> Mutable 

let obj1 = {
    id : 20,
    naming : "sahil"
}

let obj2 = obj1;
console.log(obj1);   // { id: 20, naming: 'sahil' }
console.log(obj2);   // { id: 20, naming: 'sahil' }

obj2.id = 30;
console.log(obj1);   // { id: 30, naming: 'sahil' }
console.log(obj2);   // { id: 30, naming: 'sahil' }
// agar ham ek object ke kisi key- value ko change krte h to dusre object ke key value bhi change hoge