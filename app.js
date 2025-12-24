let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = false        //player X player O

//2D Array
const winningPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){ //player O
            box.innerText = "O";
            turnO = false;
        }else{ //player X
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

const checkWinner = () => {
    winningPattern.map((pattern,index)=>{
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(!!pos1Val && !!pos2Val && !!pos3Val){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                document.querySelector("#msg").innerText = `Winner is ${pos1Val === "X" ? 'Player X' : "Player O"}`;
                msgContainer.classList.remove("hide");
                disabledBoxes();
            }
        }

    })
}

const disabledBoxes = () => {
    boxes.forEach((box)=>{
        box.disabled = true;
    })
}

const enableBoxes = () => {
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerText = ""
    })
}

const resetGame = () => {
    enableBoxes();
    msgContainer.classList.add("hide");
    turnO = false;
}

newbtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);