const button = document.getElementById('btn')
const countEl = document.getElementById('count')



function throttledCounter() {
    let count = 0;
    let flag = false;

    return function () {
        if (flag) return;

        count++
        countEl.textContent = count

        flag = true;

        setTimeout(() => {
            flag = false;
        }, 1000);
    }

}

const throttledClick = throttledCounter()
button.addEventListener("click", throttledClick)