let r = document.querySelector(".r");
let g = document.querySelector(".g");
let b = document.querySelector(".b");
let y = document.querySelector(".y");
let main = document.querySelector("main");
let btn = document.querySelector(".btn");
let print = document.querySelector(".print");
let i = document.querySelector("input");

r.addEventListener("click" , ()=>{
    main.style.backgroundColor = "red" ;
})

g.addEventListener("click" , ()=>{
    main.style.backgroundColor = "green" ;
})

b.addEventListener("click" , ()=>{
    main.style.backgroundColor = "blue" ;
})  

y.addEventListener("click" , ()=>{
    main.style.backgroundColor = "yellow" ;
})

btn.addEventListener("click" , ()=>{
    print.textContent = i.value ;
})