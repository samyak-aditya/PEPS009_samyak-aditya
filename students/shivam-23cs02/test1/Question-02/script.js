const text=document.getElementById("text")
const count=document.getElementById("char-count")

text.addEventListener("input", function(){
    let len=text.value.length;
    console.log(text.value)
    count.innerText= `${len}/100`;
    console.log(len)
    if(len>100)
    {
        text.style.color="red"
    }
    else
    {
        text.style.color="black"
    }
})