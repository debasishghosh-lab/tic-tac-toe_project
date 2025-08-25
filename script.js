let button=document.querySelectorAll(".box");
let reset_btn=document.querySelector("#reset");
let msg=document.querySelector("#msg");
let winner=document.querySelector(".winner");

let turn_O=true;
let count=0;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame=()=>{
    turn_O=true;
    enableButtons();
    winner.classList.add("hide");
};

const disableButtons=()=>{
    for(let b of button){
        b.disabled=true;
    }
};

const enableButtons=()=>{
    for(let b of button){
        b.disabled=false;
        b.innerText="";
    }
};

const gameDraw=()=>{
    msg.innerText=`The Game is A DRAW`;
    winner.classList.remove("hide");
};
const showWinner=(winnerP)=>{
    msg.innerText=`Congratulations The Winner is ${winnerP}`;
    winner.classList.remove("hide");
    disableButtons();
};

button.forEach((box)=>{
    box.addEventListener("click",()=>{
    if(turn_O){
        box.innerText="O";
        turn_O=false;
    }else{
        box.innerText="X";
        turn_O=true;
    }
    box.disabled=true;
    count++;
    let result=checkWinner();

    if(count==9 && !result){
        gameDraw();
    }
})
})



const checkWinner=()=>{
    for(let pattern of winPatterns){
        
        let val1=button[pattern[0]].innerText;
        let val2=button[pattern[1]].innerText;
        let val3=button[pattern[2]].innerText;

        if(val1&& val2 && val3){
            if(val1===val2 && val2===val3){
                showWinner(val1);
                return true;
            }
            
        }
    }
};

reset_btn.addEventListener("click",resetGame);

