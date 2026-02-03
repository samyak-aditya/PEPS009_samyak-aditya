const text = document.getElementById('count')
const btn = document.getElementById('btn')
btn.addEventListener('click', throtle())

function throtle(){
    let count = 0;
    let isT = false;

    return function(){
        if(!isT){
            count++;
            text.innerText = count;
            isT = true;
            
            setTimeout (() => {
                isT = false;
            },1000)
        }
    }
}
