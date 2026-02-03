const textarea = document.getElementById('text')
const charCount = document.getElementById('char-count')

const MAX_LIMIT = 100


textarea.addEventListener('input', () => {
    const currentLength = textarea.value.length;
    
    charCount.textContent = `${currentLength} / ${MAX_LIMIT}`

    if(currentLength > MAX_LIMIT) {
        charCount.style.color = "red";
    } else {
        charCount.style.color = ""
    }
})