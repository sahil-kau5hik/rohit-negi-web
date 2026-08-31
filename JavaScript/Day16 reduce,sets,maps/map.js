// map 

// map is collection of key-value pairs where both keys and value can be any data types
// (primitive or object).Unlike regular js objects, a Map naintains the order of its elements based on insertion &
// allows keys of any data type(even object,function,primitive type).
// whereas objects only allows strings or symbol as keys.

// set(key,value) , get(key) , has(key) , delete(key) , clear() , size
//for(let [key,value] of map){ console.log(key,value);}
// map.forEach(value,key) => { console.log(key, value);};

// const map1 = new Map();
// map1.set(3,90);
// map1.set("rohit",10);
// map1.set(true,"mphan");
// map1.set(true,"m");  //value ko update krega
// console.log(map1);                   // Map(3) { 3 => 90, 'rohit' => 10, true => 'mphan' }

// map1.delete(3);
// console.log(map1);

// console.log(map1.has(1));             // false

// console.log(map1.size);               // 3

// map1.clear();
// console.log(map1);                   // Map(0) {}

// const map2 = new Map([
//     [4,"rohit"],
//     ["mohan",20],
//     [1,true],
// ]);
// console.log(map2);             // Map(3) { 4 => 'rohit', 'mohan' => 20, 1 => true }

// // for-of loop
// for(let value of map2){
//     console.log(value);
// }
// for(let [key,value] of map2){
//     console.log(key,value);
// }

// console.log(map2[4]);