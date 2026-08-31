//topic is advance loop

let obj = {
    name:"sahil",
    age:23,
    gender:"male",
    city:"hansi"
}

//for in loop , i can iterate over keys in an object
for(let key in obj){
    console.log(key   , obj[key]); 
}

// // Object.keys(obj);
// console.log(Object.keys(obj));

let obj2 = Object.create(obj);
console.log(obj2);
obj2.money = 420;
obj2.id = 101;
// console.log(obj2);
console.log(Object.keys(obj2)); 
// ye sirf khud ki key value ko deta h na ki inherited wale ki   
for(let key in obj2){
    console.log(key   , obj2[key]); 
}
// ye sab key value ko deta h inherited wale object and khud wali both ->inherited wali key ka bhi access hoga
   
