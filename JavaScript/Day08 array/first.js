console.log("Welcome to Day 08");

let arr = [2,1,35,8,9,"rohit",true,8,8];

// accessing an array elements
// at() is an latest method which takes negative index also
// console.log(arr[4]);     // 9  
// console.log(arr.at(4));  // 9

// array length
// console.log(arr.length);
// const newarr = arr;
// console.log( newarr == arr);       //true -> reference ke according same array ko point krne lg jate h

// if we only copy the the array and newarr is pint to another address
const newarr = structuredClone(arr);
// console.log( newarr == arr);            // false

// push and pop function 
// arr.push("aarav");             // add in last index
// console.log(arr);
// arr.pop();             // delete from last index
// console.log(arr);

// unshift and shift function 
// arr.unshift("aarav");             // add in first index
// console.log(arr);
// arr.shift();             // delete from first index
// console.log(arr);

// delete
// delete arr[0];             // ye delete to kr dega lakin space reserve rakhega
// console.log(arr);

// index
// console.log(arr.indexOf(8));         // starting index btayega -> 3
// console.log(arr.lastIndexOf(8));     // last index btayega  -> 8
// console.log(arr.includes(8));       // checks the element is present or not

//slice method
// console.log(arr.slice(1,3));     // extract an portion without modifying original array
// console.log(arr);                // [ 2, 1, 35, 8, 9, 'rohit', true, 8, 8 ]

//  splice method
// syntax -> splice(starting_index, total_elements_delete, add_values)
// console.log(arr.splice(1,3));    // modify the original array
// console.log(arr);                // [ 2, 9, 'rohit', true, 8, 8 ]

// toString method
// console.log(arr.toString());                 // 2,1,35,8,9,rohit,true,8,8
// console.log(typeof arr.toString());          // string
// console.log(arr.join("*"));                  // 2*1*35*8*9*rohit*true*8*8

// concatenation
// let arr1 = [1,2,3,4,5];
// let arr2 = [6,7,8,9];
// let arr3 = [10,11];
// console.log(arr1.concat(arr2,arr3));        // [ 1, 2, 3, 4,  5,  6, 7, 8, 9, 10, 11]
// arr1.push(arr2); 
// console.log(arr1);                          // [ 1, 2, 3, 4, 5, [ 6, 7, 8, 9 ] ]  -> like 2D array formation


// 2D array
let ar = [1,2,3,4,5,6,7,8,9];              // 1D array
let arr2d = [[1,2,3],[4,5,6],[7,8,9]];      // 2D array
console.log(arr2d[0][2]);                     // 3

// 2d array ka 1d me conversion-> bracket ke andar jitne level tk krna h vo mention kro  , 1 is by default in them
let nwarr = arr2d.flat();
console.log(nwarr);

let abc = [1,2,1,1];
// check the input thing is an array or not
console.log(Array.isArray(abc));    // true

// let ac = new Array(2,);   // isme ek problem h single element dete h to vo utne size ka array bna deta h na ki 1 size ka array
// console.log(ac.length);      // 2
// let ac = new Array(2,4);
// console.log(ac);             // [ 2, 4 ]

// NOTE : 
// in js , elements of an array is not stored in continuous memory location
// because pehle se pta nahi hota ki ek element kitni space lega 
// kya pta pehle element number ho to 8 byte le and then update hokr 20 byte ki string store krne pde to vo hoge nahi
// other language me continuous and same data types wale elements store hote h array me