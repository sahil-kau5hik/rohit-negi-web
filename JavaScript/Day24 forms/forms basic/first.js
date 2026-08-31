// *****************************************************

// const form = document.querySelector('form');

// form.addEventListener('click',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// jab bhi field me kuch bhi fill krege console me aata rahega , har button click pr
// form.addEventListener('input',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// jab bhi kisi field me change krege ,tb ye triger hoga jab complete field fill krke bahar aayege
// form.addEventListener('change',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// focus bubble nahi krta isliye focusin ka use krte h
// // focusin -> jab kisi field pr focus krte h ,jo bhi value usme pehle rakhe hoti h usko print kr deta h
// form.addEventListener('focusin',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// focusout -> jab kisi dusre field pr focus krte h ,jo bhi value pehle wali field me rakhe hoti h usko print kr deta h
// form.addEventListener('focusout',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// form.addEventListener('submit',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log("form submitted");
// })  

// form.addEventListener('reset',(event)=>{
//     // isse pta chelga form me kaha click kiya h
//     console.log(event.target.value);
// })

// *****************************************************************

const form = document.querySelector('form');

form.addEventListener('submit',(event)=>{

    event.preventDefault();

    // const first = document.getElementById('first');
    // console.log(first.value);

    // const second = document.getElementById('second');
    // console.log(second.value);

    // const third = document.getElementById('third');
    // console.log(third.value);

    // data.keys() -> isse iterator milta h jis pr iterate krne pr keys or value mil jayege
    const data = new FormData(form);

    // for(let key of data.keys()){
    //     console.log(key);
    // }

    // destructure krke dono pta lga skte h
    // data.entries() -> keys,value ki form me array dega har ek pair ka
    for(let [key,value] of data.entries()){
        console.log(key,value);
    }

    // console.log(Array.from(data.keys()));               // array me convert kr dega
    // console.log(Array.from(data.values()));

    // const result = document.getElementById('result');
    // result.innerText = `${first.value} ${second.value} is a good boy`;

    // document.body.append(result);
});

