let gameseq=[];
let userseq=[];

let btns=["yellow","green","pruple","red"]
let satrted=false;
let level= 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(satrted==false){
        console.log("Game is started");
        satrted=true;

        levelUp();
    }
   
});


function gameFlash(box){
    box.classList.add("flash");
    setTimeout(function(){
        box.classList.remove("flash");
    },250);
}
function userFlash(box){
    box.classList.add("userFlash");
    setTimeout(function(){
        box.classList.remove("userFlash");
    },250);
}
function levelUp(){
    userseq=[];
    level++;
    h2.innerText= `Level ${level}`;
    let randInd=Math.floor(Math.random()*3);
    let randColor=btns[randInd];
    gameseq.push(randColor);
    console.log(gameseq);
    let randbtn=document.querySelector(`.${randColor}`);
    gameFlash(randbtn);
}
function checkAns(idx){
    // console.log("cur level :",level);
    // let idx=level-1;

    if(userseq[idx]===gameseq[idx]){
        if(gameseq.length==userseq.length){
           setTimeout(levelUp(),1000);
        }
    }else{
        h2.innerHTML=`Game over! Your Score was <br>${level}</b> <br>press any key to start .`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150)
        reset();
    }

}
function btnPress(){
    // console.log(this)
    let btn=this;
    userFlash(btn);
    console.log(gameseq);

    let userColor= btn.getAttribute("id");
    userseq.push(userColor);
    checkAns(userseq.length-1);
    
}
let allbtn=document.querySelectorAll(".box");
for(btn of allbtn){
    btn.addEventListener("click",btnPress);
}

function reset(){
    satrted=false;
    gameseq=[];
    userseq=[];
    level=0
}