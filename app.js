let gameSeq = [];
let userSeq = [];
let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress" , function (){
    if(started == false){
     console.log("game started !");
     started = true;
    }
    levelup();
});

function gameFlash(btn){
btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");
},250);
}
function userFlash(btn){
btn.classList.add("userflash");
setTimeout(function(){
    btn.classList.remove("userflash");
},250);
}

function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randcolor = btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    console.log(randcolor)

    gameFlash(randbtn);
};

function check(idx){
    if(gameSeq[idx] === userSeq[idx]){
        if(gameSeq.length == userSeq.length){
           setTimeout(levelup,1000);
        }
        console.log("same ");

    }else{
        h2.innerHTML = `game over! your score is <b> ${level} </b>. <br>Press any key to start the game.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout( function (){document.querySelector("body").style.backgroundColor="white"},250);
        reset();
    }
};

let allbtns = document.querySelectorAll(".btn");

function btnpress(){
    console.log("button was pressed!");
    let btn = this;
    userFlash(btn);
    let usercolor = btn.getAttribute("id");


    userSeq.push(usercolor);
    check(userSeq.length-1);
}


for (btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}