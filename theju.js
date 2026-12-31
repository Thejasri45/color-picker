let box = document.getElementById("box");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");
let col = document.getElementById("col");


btn1.addEventListener("click" , function(){
    box.style.backgroundColor="#e0e0e0" ;
    col.textContent="#e0e0e0";
    col.style.color = "#e0e0e0";
});
btn2.addEventListener("click" , function(){
    box.style.backgroundColor= "#6fcf97";
    col.textContent="#6fcf97";
    col.style.color = "#6fcf97";
});
btn3.addEventListener("click" , function(){
    box.style.backgroundColor= "#56ccf2";
    col.textContent="#56ccf2";
    col.style.color = "#56ccf2";
});
btn4.addEventListener("click" , function(){
    box.style.backgroundColor= "#bb6bd9";
    col.textContent="#bb6bd9";
    col.style.color = "#bb6bd9";
    
});


