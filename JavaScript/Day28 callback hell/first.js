// // call back Hell


// // callback function:
// // function fetchuser1(){
// //     console.log("Fetching the user Detail.....")
// //     setTimeout(()=>{
// //      console.log("Data fetched succesfully");
// //      const name = "Rohit";
// //     //   Data fetched from backend
    
// //     greet(name);
// //     },2000)
// // }

// // function fetchuser2(){
// //     console.log("Fetching the user Detail.....")
// //     setTimeout(()=>{
// //      console.log("Data fetched succesfully");
// //      const name = "Rohit";
// //     //   Data fetched from backend
    
// //     meet(name);
// //     },2000)
// // }


// // function fetchuser(){
// //     console.log("Fetching the user Detail.....")
// //     setTimeout(()=>{
// //      console.log("Data fetched succesfully");
// //      const obj = {
// //         name: "Rohit",
// //         age:28,
// //         city:"Delhi",
// //      }
// //     //   Data fetched from backend
    
// //     greet(obj);
// //     },2000)
// // }


// // function fetchuser1(){
// //     console.log("Fetching the user Detail.....")
// //     setTimeout(()=>{
// //      console.log("Data fetched succesfully");
// //      const obj = {
// //         name: "Rohit",
// //         age:28,
// //         city:"Delhi",
// //      }
// //     //   Data fetched from backend
    
// //     printAge(obj);
// //     },2000)
// // }

// function greet(obj){
//     console.log(`Hello ${obj.name}`);
// }

// // fetchuser();
// // fetchuser1();


// function meet(obj){
//     console.log(`Hello ${obj.name}, I will meet you in Delhi`);
// }

// function edit(obj){
//     console.log(`Edit ${obj.name}, of the user`)
// }

// function printAge(obj){
//     console.log(`User ${obj.age}`)
// }

// // fetchuser(greet);
// // fetchuser(meet);
// // fetchuser(greet);
// // fetchuser(edit);


// //  User data fectch: 
// // {
// //         name: "Rohit",
// //         age:28,
// //         city:"Delhi",
// //  }
// // 1: greet
// // 2: meet
// // 3: edit
// // 4: age

// function fetchdata(callback){
//     console.log("Fetched info of user");

//     setTimeout(()=>{
//       console.log("User detail fetched succesfully");
//       const obj = {
//                 name: "Rohit",
//                 age:28,
//                 city:"Delhi",
//          }

//         callback(obj);
//     },2000)
// }

// fetchdata(edit);
  

// ****************************    ****************************

// call abck hell

// callback function
function fetchuser(callback){
    console.log('fetching the user details');
    setTimeout(()=>{
        console.log("data fetched successfully");
        const obj = {
            name:'sahil',
            age : 25,
            city:'hisar'
        };
        // data fetched fron beckend
        callback(obj);
    },2000)
}

function greet(obj){
    console.log(`hello ${obj.name}`);
}

function meet(obj){
    console.log(`hello ${obj.name} , i will meet you in delhi`);
}

function edit(obj){
    console.log(`edit name  ${obj.name} , of the user`);
}

function printAge(obj){
    console.log(`age of ${obj.name} is ${obj.age} `);
}

fetchuser(greet);
fetchuser(meet);
fetchuser(edit);
fetchuser(printAge);

