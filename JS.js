let boxes= document.querySelectorAll(".box");
let turnO=true;
let resultMsg = document.querySelector(".result");
let resetBtn= document.querySelector(".reset-btn");
let winPtr=[
[0, 1, 2],  // Top Row
[3, 4, 5], // Middle Row
[6, 7, 8],  // Bottom Row
[0, 3, 6],  // Left Column
[1, 4, 7],  // Middle Column
[2, 5, 8],  // Right Column
[0, 4, 8],  // Top-Left to Bottom-Right Diagonal
[2, 4, 6],  // Top-Right to Bottom-Left Diagonal
]



boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box is clicked")
        if(turnO){
            box.innerText="O";
            turnO= false;
        }else{
            box.innerText="X";
            turnO= true;
        }
           box.disabled=true;
           winCheker();
    })
    
})


let winCheker = ()=>{
    for (ptr of winPtr){

            let ps1Vl= boxes[ptr[0]].innerText;
            let ps2Vl= boxes[ptr[1]].innerText;
            let ps3Vl= boxes[ptr[2]].innerText;

    if (ps1Vl!="" && ps2Vl!= "" && ps3Vl!=""){
        if (ps1Vl == ps2Vl && ps2Vl == ps3Vl){
            console.log(`Player ${ps1Vl} is winner`);
            resultMsg.innerText=`Player ${ps1Vl} is winner`;
            resultMsg.classList.remove("hide");
            for(box of boxes){
                box.disabled=true;
            }
        }
    }
    }
}

let resetGame = () =>{
    turnO=true;
    resultMsg.innerText="";
     for(box of boxes){
        box.disabled=false;
        box.innerText="";
         }
    
} 

resetBtn.addEventListener("click", resetGame);