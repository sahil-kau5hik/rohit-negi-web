console.log(" reduce , map , set ");

// reduce function 
// const arr = [10,20,30,40,50];
// //const result = arr.reduce(callback function,initialization);
// const result = arr.reduce((acc,curr)=> acc+curr,0);
// console.log(result);                  // 150

let arr= ["orange","apple","banana","mango","apple","banana","mango","mango"];
const result = arr.reduce((acc,curr)=>{
    // if(acc.hasOwnProperty(curr)){
    //     acc[curr]++;
    // }
    // else
    //     acc[curr] = 1;

    // ternary operator also used
    acc.hasOwnProperty(curr)? acc[curr]++:acc[curr] = 1;

    return acc;
},{})
console.log(result);
