let CCount = 0;
const saveScore = Number(localStorage.getItem("cheatScore"));
if (Number.isSafeInteger(saveScore) && saveScore >= 0) {
    CCount = saveScore
}

let Cvalue = 1;

let NextX2 = 100;

let ZCounter = 0

setInterval(ZClock, 1000);

const colors = ["#a0009d", "#ff0000", "#0b00a4", "#171717"];

let dark = localStorage.getItem("dark") === "true";

let random = Math.floor(Math.random() * 100) + 1;

function enter() {
    let input = Number(document.getElementById("TBox").value);
    if (input < random){
        document.getElementById("hint").textContent = "Dein Guess ist kleiner als die Zahl!";
    }
    else if(input > random){
        document.getElementById("hint").textContent = "Dein Guess ist größer als die Zahl!";
    }
    else if(input == random){
        document.getElementById("hint").textContent = "Richtig!🎉";
    }
    else{
        document.getElementById("hint").textContent = "Dein Guess ist... Keine Zahl...🤦‍♂️";
    }
    document.getElementById("TBox").value = "";
}

function declick() {
    document.body.classList.remove("CCanim");
}

function clicked() {
    CCount += Cvalue;
    document.getElementById("score").textContent = CCount;
    document.body.classList.add("CCanim");
    setTimeout(declick, 50);
    if (CCount >= NextX2) {
        document.getElementById("x2B").style.display = "block";
    }
    if (CCount >= 200) {
        document.getElementById("ZüB").style.display = "block";
    }
}

function x2B() {
    Cvalue *= 2;
    NextX2 *= 2;
    document.getElementById("x2B").style.display = "none";
}
function ZüB() {
    CCount -= 200;
    document.getElementById("ZüB").style.display = "none"
    ZCounter += 1
    document.getElementById("score").textContent = CCount
}
function ZClock() {
    CCount += ZCounter;
    document.getElementById("score").textContent = CCount;
}

function showDiv(id) {
  let pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}

function ModeChange() {
    const isDark = document.body.classList.toggle("darkmode");
    const logo = document.getElementById("logo");

    logo.src = isDark
        ? "./images/dark.png"
        : "./images/Unbenannt.jpg";

    localStorage.setItem("dark", String(isDark));
}
function clock() {
  let jetzt = new Date();

  let h = String(jetzt.getHours()).padStart(2, "0");
  let m = String(jetzt.getMinutes()).padStart(2, "0");
  let s = String(jetzt.getSeconds()).padStart(2, "0");

  document.getElementById("clock").textContent = h + ":" + m + ":" + s;
}

setInterval(clock, 1000);
clock();

// Gespeicherten Modus wiederherstellen
if (dark) {
    document.body.classList.add("darkmode");
    document.getElementById("logo").src = "./images/dark.png";
}