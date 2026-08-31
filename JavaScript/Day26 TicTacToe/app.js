// let turn = 'O';
// let total_turn = 0;


// let winner = [
//     [0,1,2],[3,4,5],[6,7,8],
//     [0,3,6],[1,4,7],[2,5,8],
//     [0,4,8],[2,4,6]
// ];

// let board_array = new Array(9).fill("E");
// //   0.  1.  2.  3.  4.  5.  6.  7.  8
// // ["E","E","E","E","E","E","E","E","E"]


// function checkWinner(){
   
//     for(let [index0,index1,index2] of winner)
//     {
//         if(board_array[index0]!="E"&&board_array[index0]===board_array[index1]&&board_array[index1]===board_array[index2])
//             return 1;
//     }


//     return 0;

// }



// // Print sahi se ho rha hai....

// const printer = (event)=>{
   
//     const element = event.target;
//     // if board is empty
//     if(board_array[element.id]==="E") 
//    {
//     total_turn++;
//     if(turn==='O')
//     {
//         element.innerHTML = "O";
//         board_array[element.id] = "O";
//         if(checkWinner())
//         {
//             document.getElementById('winningMessage').innerHTML = "Winner is O";
//             board.removeEventListener('click',printer);
//             return;
//         }
//         turn = "X";
//     }
//     else{
//         element.innerHTML = "X";
//         board_array[element.id] = "X";
//         if(checkWinner())
//         {
//             document.getElementById('winningMessage').innerHTML = "Winner is X";
//             board.removeEventListener('click',printer);
//             return;
//         }
//         turn = "O";
//     }

//     if(total_turn==9)
//     {
//         document.getElementById('winningMessage').innerHTML = "Match is Draw";
//         board.removeEventListener('click',printer);
//     }

//   }   
// }




// const board = document.querySelector('.board');
// board.addEventListener('click',printer);


// const Restart = document.getElementById("restartButton");
// Restart.addEventListener('click',()=>{
//    const cell = document.getElementsByClassName('cell');

//    Array.from(cell).forEach((value)=>{
//      value.innerHTML = "";
//    })


//    turn = "O";
//    total_turn = 0;
//    board_array = new Array(9).fill("E");
//    document.getElementById('winningMessage').innerHTML = "";
//    board.addEventListener('click',printer);

// })


// // Homework Project: Rock paper scissor

// *************************     ***********************

let turn = 'o';              // btayega ki starting 'o' se hogi
let total_turn = 0;          // its tell how many cell are filled without 'E'

// winning cases ka array bna liya compare krne ke liye
let winner = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// pure board kme 'E' bhar diya
let board_array = new Array(9).fill('E');

// ye sabhi cell me fill value ko winner array se match krega and btyega winner bn gya ya nahi
function checkWinner(){

    for(let [index0,index1,index2] of winner){

        // ye winner wale ek ek array ko pkd kr dekhega value teeno equal h and 'E' nahi h 
        if((board_array[index0]!='E') && (board_array[index0]===board_array[index1]) && (board_array[index1]===board_array[index2])){
            return 1;
        }
    }

    return 0;
};

// callback function h cell me value fill krane ke liye
function printer(event){
    // console.log(event.target.id);
    const element = event.target;             // isse pta lgega konsi cell me click hua h

    // ye condition isliye taki already fill value ko change na kre 'E' wali change ho skte h
    if(board_array[element.id]==='E')
  {
    total_turn++;
    if(turn === 'o'){
        element.innerHTML = 'o';
        board_array[element.id] = 'o';
        if(checkWinner()){
            // winning msg print krane ke liye
            document.getElementById('winningMessage').innerHTML = 'winner is O';
            // winner bnne ke baad addEventListner ko remove krne ke liye taki iske baad value fill na ho
            board.removeEventListener('click',printer);
            // iske baad sidha bahar chla jaye warna match draw wali condition pr chla jayega
            return;
        }
        // 'o' fill krne ke baad turn ke value change krne hogi taki next cross fill ho ske
        turn = 'x';
    }
    else{
        element.innerHTML = 'x';
        board_array[element.id] = 'x';
        if(checkWinner()){
            document.getElementById('winningMessage').innerHTML = 'winner is X';
            board.removeEventListener('click',printer);
            return;
        }
        turn = 'o';
    }

    // is condition se jb pure cell bhar jayege and koe winner nahi hoga to match draw message print krane ke liye
    if (total_turn == 9)
        document.getElementById('winningMessage').innerHTML = 'Match Draw! ';
  }
}

// board ko access krne ke liye
const board = document.querySelector('.board');

// board pr addEventListner add krne ke liye
board.addEventListener('click',printer);

// restart button ko active krna 
const restart = document.getElementById("restartButton");
restart.addEventListener('click',()=>{
    // sabhi div ko access jiska class cell h
    const cell = document.getElementsByClassName('cell');

    // sb cell ki value dobara empty kr de
    Array.from(cell).forEach((value)=>{
        value.innerHTML = '';
    })

    turn = 'o';
    total_turn = 0;
    // board ko dobrara 'E' se fill kr diya
    board_array = new Array(9).fill('E');
    // winningMessage ko empty kr diya
    document.getElementById('winningMessage').innerHTML = '';
    // dobara se start krne ke liye addEventListener lga diya
    board.addEventListener('click',printer);

})

