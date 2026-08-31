// lecture 15 call back

// property like writable etc. are false due to prevent accidental change in amin property

// // for of loop : used for array is good
// const arr = [1,2,3,4,5];
// for(let value of arr){
//     console.log(value);
// }
// // also applicable on string
// let str = "abcde";
// for(let value of str){
//     console.log(value);
// }

// // don't apply on object -> object are not iterable so it give am error(typeerror)
// const obj = {
//     name:"sahil",
//     age:20,
//     gender:"male"
// }
// for(let value of obj){
//     console.log(value);
// }
// agar krna he h to is tarike se kr lena
// for(let value of Object.keys(obj)){
//     console.log(value, obj[value]);
// }

//forEach
// let arr = [1,2,3,4,5];
// arr.forEach(callBackfunction){};
// arr.forEach(function(num,index,arr){
//     console.log(num,index);
//     arr[index] = num*2;
// })
// console.log(arr); 
//second way
// arr.forEach( num=> console.log(num) );


// //call back function -> ek function me as a argument dusre function ka reference ko bhejna 
// function names(fun){
//     console.log("hello i am sahil ");
//     fun();
// }
// function greet(){
//     console.log("call back function ");
// }
// names(greet);

// function fetchData(){
//     console.log("i am fetch data");
// }
// setInterval(fetchData,2000);


// filter -> isme bhi hum for each ki trah argument pass krte h
// 1st example of filter
// let arr = [1,2,3,4,5];
// const result = arr.filter((num)=>{
//     return num%2==0;
// })
// 2nd way -> arrow function
// const result = arr.filter(num => num%2==0)
// console.log(result);
//   2nd example of filter
// const students = [
//     {name:"sahil",age:20,marks:30},
//     {name:"rahul",age:18,marks:40},
//     {name:"aarav",age:29,marks:20},
//     {name:"neeraj",age:17,marks:45},
//     {name:"varun",age:22,marks:11}
// ];
// // const result = students.filter((obj)=> obj.marks >= 30);
// const result = students.filter(({marks})=> marks >= 30);
// console.log(result);


// // map function : ye filter ka advance h ye elements ko modify bhi kr skta h 
// //                balki filter sirf elements ko condition ke base pr pick krta tha
// let arr = [1,2,3,4,5];
// const result = arr.map((num)=>{
//     return num*num;
// })
// console.log(result); 


// // abb hme sirf even no. ka he square chaiye -> us efilter and map function both
// let arr = [1,2,3,4,5];
// const result = arr.filter(num => num%2==0).map(num => num*num);
// console.log(result);                            //  [ 4, 16 ]