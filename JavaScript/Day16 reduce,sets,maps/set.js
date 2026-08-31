// let arr = [10,20,30,40,50];
// set : unique value
// const set1 = new Set([10,20,30,40,20]);
// console.log(set1);

// const set1 = new Set([10,20,30,40,20]);
// console.log(typeof set1);             // object

// const set2 = new Set();
// set2.add(4);
// set2.add(6);
// set2.add("rohit");
// console.log(set2);
// console.log(set2.size);

// use of has :return a boolean indicating whether an element with the specified value exists in the Set or not.
// const user_id = new Set(["rohit_negi","sahil_kau5hik","ashish_sharma","v_kumar007"]);
// let new_user = "sahil_kau5hik";
// console.log(user_id.has(new_user));                 // true
// console.log(user_id.has("sahil_kaushik"));          // false


// // property of set : add , delete , has , size, clear
// const set3 = new Set();
// set3.add(1);                           // add value in set
// set3.add("sahil");
// console.log(set3);                     // Set(2) { 1, 'sahil' }

// set3.delete(1);                        // delete an value from set
// console.log(set3);                     // Set(1) { 'sahil' }

// console.log(set3.has("sahil_kaushik"));       // false

// console.log(set3);
// set3.clear();                         // make set empty
// console.log(set3);                    // Set(0) {}

// // conversion of array into set and vice-vera
// let arr = [10,20,30,40,50,20,50,10,20];
// const set4 = new Set(arr);
// console.log(set4);                        // Set(5) { 10, 20, 30, 40, 50 }
// arr = [...set4];
// console.log(arr);                        // [ 10, 20, 30, 40, 50 ]

// // union of 2 sets
// let set5 = new Set([10,20,38,11]);
// let set6 = new Set([10,25,48,11]);
// let set7 = new Set([...set5,...set6]);
// console.log(set7);

// // intersection of 2 sets
// // filter : array
// const result = [...set5].filter((num)=>set6.has(num));
// console.log(result);                                     // [ 10, 11 ]
// const result1 = new Set([...set5].filter((num)=>set6.has(num)));
// console.log(result);                                     // Set(2) { 10, 11 }

// iterate over set
// for of : iterator
for(let value of set5){
    console.log(value);
}
// for each
set5.forEach((value)=>console.log(value));
