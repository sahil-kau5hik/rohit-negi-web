import React from "react";
import ReactDOM from "react-dom/client"

// const element1 = <h1>Hello Coder Army</h1>
// // JSX: JS Expression (Output laake de: Result produce)
// // JSX: Statement (unko aap nahi likh sakte)

// // props = {
// //     name:"Rohit Negi",
// //     age:"23"
// // }

// // Result produce hona chaiye: string , number, array
// function Greet(props) {
//     console.log(props);
//     return <h2>Ram Ram Bhaiya ji {props.name} {props.age}</h2>
// };

// const element2 = <Greet name="Rohit Negi" age="23"/>

// const element3 = <h1 id="first" className="Second"></h1>

// // <Greet/>: Function call
// // <div> <h1> <ul>
// const Root = ReactDOM.createRoot(document.getElementById('root'));
// Root.render(element2);

// *****************************      ********************

const element1 = <h1>Hello Coder Army</h1>;

// jsx -> isme js expression daal skte h statement nahi 
// {let a = 2;} -> not possible bcz it is statement

// props = {
//     name:"Rohit Negi",
//     age:"23"
// }

// Greet function props ko as a object ki trah lege jase upper diya h 
function Greet(props){
    return <h2>ram ram bhaiya ji {props.name}</h2>
}

const element2 = <Greet name="Rohit" age="23"/>

const Root = ReactDOM.createRoot(document.getElementById('root'));
Root.render(element2);
// function ka first letter capital hona chaiye ye jsx ka rule h na ki js ka and ye isliye
// taki vo built in tag and user defined function ko smj paye 