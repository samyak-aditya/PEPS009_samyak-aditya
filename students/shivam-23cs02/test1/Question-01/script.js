const btn=document.getElementById("btn")
const co=document.getElementById("count")
let k=0


btn.addEventListener("click", function(){
    k++;
    co.innerText=k;
})