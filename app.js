let boxes = document.querySelectorAll(".box");
let restbtn = document.querySelector("#reset-btn");
let gameNewButton = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [2,4,6],
];

const restgame =()=>{
   turnO = true;
   enabledBtn();
   msgcontainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",() =>{
       if(turnO){
        box.innerText = "O";
        turnO = false;
       }else{
          box.innerText = "X"
          turnO = true;
        }
       box.disabled = true; 
       cheakwinner();
    });
});

const disabledBtn = ()=>{
    for(box of boxes){
        box.disabled =true;
    }
}

const enabledBtn = ()=>{
    for(box of boxes){
        box.disabled =false;
        box.innerText = "";
    }
};

const showWinner = (winner)=>{
    msg.innerText =`congragulation , winner is ${winner}`;
    msgcontainer.classList.remove("hide");
     disabledBtn();
}

const cheakwinner = ()=>{
    for(let pattern of winPatterns){      
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val != "" &&pos3Val !=""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
            }
        }
   }
}
gameNewButton.addEventListener("click",restgame);
restbtn.addEventListener("click",restgame);