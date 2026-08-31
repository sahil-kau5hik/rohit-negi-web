const grandParent = document.getElementById("grandParent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

// event bubbling : inside to outside 
// event capturing : outside to inside
// addEventListener(event,callBack,capturing)
// event.stopPropagation() : yaha hme apne bubling and capturing stop krne h vaha use kr skte h

child.addEventListener('click',(event)=>{
    console.log("child Clicked");
},false)

parent.addEventListener('click',(event)=>{
    console.log("parent Clicked");
},false)

grandParent.addEventListener('click',(event)=>{
    console.log("grandParent Clicked");
    // console.log(event.target);
},false)

