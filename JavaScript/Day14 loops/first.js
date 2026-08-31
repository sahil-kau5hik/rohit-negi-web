// let obj = {};
// console.log(obj);

// obj.name = "rohit";
// // key value writable enumerable configurable
// console.log(Object.getOwnPropertyDescriptor(obj,'name'));
// /*
// {
//   value: 'rohit',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }
// */
// // writable -> true , value ko change kr skta hu
// // configurable -> true , writable and enumerable ki value ko change kr skta hu
// obj.name = "mohit";


// let obj = {};
// Object.defineProperty(obj,'name',{
//     value: 'rohit',
//     writable: false,
//     enumerable: true,
//     configurable: true
// })
// obj.name = 'mohit';
// console.log(obj);   // -> name ki value change nahi hue rohit hi rahi


const customer = {
    // name:"rohit",
    age:23,
    account_number:2001,
    balence:200
}
console.log(customer.hasOwnProperty("name"));
// // name, account_number , change nahi ho skte
// Object.defineProperty(customer,'name',{
//     writable:false,
// }),
// Object.defineProperty(customer,'account_number',{
//     writable:false,
// })
// customer.name = "mohit";
// customer.account_number = 3000;
// console.log(customer);



// const customer = {
//     name:"rohit",
//     age:23,
//     account_number:2001,
//     balence:200
// }

// let customer2 = Object.create(customer);
// customer2.city = "hisar";
// customer2.gender = "male";

// Object.defineProperty(customer2,"name",{
//     enumerable:false,
// })
// for(let key in customer2){
//     console.log(key); 
// } 
// now name key is not access

// Object.defineProperty(customer,"name",{
//     enumerable:false,
// })
// for(let key in customer){
//     console.log(key); 
// }
// enumerable : jis bhi key ka enumerable true hoga , un sbka access hoha ya print hoga even
// jo inherit hoke bhi koe bhi property ya key aati h usko bhi access or print krega

// console.log(Object.getOwnPropertyDescriptor(customer , 'name'));

// console.log(Object.getOwnPropertyDescriptor(Object.prototype , 'toString'));
// enumerable: false, iske vjah se ye access nahi hoti
// Object.defineProperty(Object.prototype ,'toString',{
//     enumerable:true,
// });

// for(let key in customer){
//     console.log(key); 
// }
// now toString is also print due to their enumerable property is true

