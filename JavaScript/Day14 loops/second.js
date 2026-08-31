// for in loop jiska bhi enumrable true hota h sbko print kr deta h
// for in loop : isko array ke sath nahi lete
// arr is an object

const arr = [10,20,30];
arr.name = "sahil";        // because arr bhi to object h to asa kr skte h
arr.age = 20;
for(let key in arr){
    console.log(key, arr[key]);
}
// ye abb index me name, age ko bhi print krega kyuki arr , object ki form me store hota h
// isliye array ke liye simple loop he use krna better h

for(let i = 0; i < arr.length;i++){
    console.log(i, arr[i]);
}
// ye sahi kam krega and name and age wala print nahi krega

