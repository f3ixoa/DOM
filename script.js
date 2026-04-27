//1
let changeMessage = document.getElementById('message')
message.textContent = "Добро пожаловать в JavaScript!"

//2
let changeBackground = document.getElementsByClassName('box')
for(i = 0; changeBackground.length > i; i++){
    changeBackground[i].style.backgroundColor = "green";
}

//3

let boxes = document.querySelectorAll(".boxes")
boxes.forEach(function(box){
    box.style.backgroundColor = "blue"
    box.style.border = "2px solid black";
})

let texts = document.querySelector("#text")
texts.textContent = "Text1"

//4
let highlights = document.querySelectorAll(".highlight")
highlights.forEach(function(highlight){
    highlight.style.color = "red"
})

