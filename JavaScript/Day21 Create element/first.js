//1. ***************************************************************

// function attach(content){
//     // create an element
//     const element = document.createElement("li");
//     element.innerHTML = content;

//     const element2 = document.createElement("li");
//     element2.innerHTML = content+"v2.0";

//     // elements ko add krne ke liye uske parent ka access hona chaiye
//     const parents = document.getElementById("root");
//     // now append them -> last me add ho jayega
//     // parents.appendChild(element);       // -> YE SIRF EK element ko append krega
//     parents.append(element,element2);    // -> multiple elements ko append kra skta h

// };

// attach("TS");
// attach("REACT");

//2. ***************************TextNode**************************************

// const element = document.createTextNode("hello army");

// const parent = document.getElementById("root");
// parent.append(element); 

//3.******************************AttributeNode************************************

// // jo attribute create krna h vo create kro
// const element = document.createAttribute("id");
// element.value = "first";

// // jiske sath ye attribute jodna h uska access lege
// const li = document.querySelector("li");
// // now attach attribute
// li.setAttributeNode(element);

// // agar hme 2nd list access krne pde to uper method is not suitable then use
// const par = document.getElementById("root");
// // console.log(li.children[1]);            // html collection milega then index ke according access kr lege
// par.children[1].setAttributeNode(element);

// ******************************* get, set remove attribute **************************************

// // access attributes
// const element = document.getElementById("root");
// console.log(element.getAttribute("id"));                 // root
// element.setAttribute("custom",20);                      // set new attribute
// element.setAttribute("custom",30);                      // modify old attribute
// // set new attribute with their value and if attribute already exist then modify them
// element.removeAttribute("cust");
// // remove an existing attribute if any


//****************************** Add node to DOM *************************************** */

//1. append & 2.appendChild  -> already done

// const parent = document.getElementById("root");
// const element = document.createElement("li");
// element.innerHTML = "TS";

// //3. add element at first
// parent.prepend(element);

// //4. abb mujhe 2nd li se pehle dalna h , pehle 2nd element access then use method
// const li2 = parent.children[1];
// parent.insertBefore(element,li2);           // element -> jonsa attach krna h ; li2 -> jisse pehle attach krna h

// //5. abb mujhe replace krna h pre-exist element ko 
// parent.replaceChild(element,li2);

// //6. using innerHTML
// parent.innerHTML = "TS";                   // replace whole content with this content 
// parent.innerHTML += "<li>TS</li>"             // same as append


// // 7. insertAdjacentElement
// // ul se pehle/baad div me text likha aana chaiye 
// const parent = document.getElementById("root");
// const elements = document.createElement("div");
// elements.innerHTML = "Hello coder army";
// parent.insertAdjacentElement("beforebegin",elements);
// parent.insertAdjacentElement("afterend",elements);

//8. removeChild(node);

//9. .remove() -> used to remove an element from the DOM
const child1 = document.querySelector("li");
child1.remove();

