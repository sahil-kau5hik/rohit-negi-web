// accessing html elements

// //accessing by query selector
// const id = document.querySelector("#first");
// id.innerHTML = "hello money";

// const id2 = document.querySelector(".header2");
// id2.style.background = "pink";

// const obj = document.querySelectorAll(".header1");
// console.log(obj);
// // NodeList(2)
// // 0 : h1#first.header1
// // 1 : h2#second.header1
// // length: 2

// console.log(obj[0]);
// // h1#first.header1

// console.log(obj[1]);
// // h1#second.header1

// how to iterate over nodelist

//1. obj.forEach((val)=>{
//     console.log(val);
// })

//2. for(let val of obj){
//     console.log(val);
// }

//3. for(let i = 0;i<obj.length;i++){
//     obj[i].computedStyleMap.color = "red";
// }

// const obj = document.getElementsByTagName("h1");

// let team = document.getElementsByTagName("li");

// how to iterate over them
//1. for(let i = 0; i < team.length;i++){
//     team[i].style.color = "black";
// }

//2. for(let val of team){
//     console.log(val);
// }

//3. Array.from(team).forEach((val)=>{
//     console.log(val);
// })


// ****************************************

// const list = document.querySelector("li");
// console.log(list.parentElement);
// console.log(list.parentNode);

// const par = document.querySelector("ul");
// console.log(par);
// console.log(par.childNodes);
// // nodelist me output aaya hoga and jo next line wala h usko bhi vo add krega
// // yahi nodelist ki problem h , lakin html collection me sirf tagname he aate h
// console.log(par.children);
// // abb html collection mila h and sirf html tag he output me aaye h


//******************************************************* */

// difference between innerhtml , textContent , innerText
const p1 = document.getElementById("last").innerHTML;
console.log(p1);      // hello <strong style="display: none;">army</strong>

const p2 = document.getElementById("last").textContent;
console.log(p2);      // hello army

const p3 = document.getElementById("last").innerText;
console.log(p3);      // hello

