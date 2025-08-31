let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let btns = ["red", "yellow", "green", "purple"]
let startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {
    if (started == false) {
        started = true;
        levelUP();
    }
});

function gameFlash(btn) {
    btn.classList.add("btnflash");
    setTimeout(function () {
        btn.classList.remove("btnflash")
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("btnflash");
    setTimeout(function () {
        btn.classList.remove("btnflash")
    }, 250);
}

function levelUP() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randClr = btns[randIdx];
    let randBtn = document.querySelector(`.${randClr}`);
    gameSeq.push(randClr);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length - 1 == gameSeq.length - 1) {
            setTimeout(levelUP(), 1000);
        }
    } else {
        h2.innerHTML = `Game over! Your score : <b>${level}</b>`;
        startBtn.innerText= "Again start"
        document.querySelector("body").style.backgroundColor = "red"
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white"
        }, 200)
        reset();
    }

}
let h3 = document.querySelector("h3");

function btnPress() {
    if (started == true) {
        let btn = this;
        userFlash(btn);
        let userclr = btn.getAttribute("id");
        userSeq.push(userclr);
        checkAns(userSeq.length - 1);
    }
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}