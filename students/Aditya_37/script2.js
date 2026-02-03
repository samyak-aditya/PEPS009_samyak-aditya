const textinput = document.getElementById('text');
const charCount = document.getElementById('char-count');

const limit = 100;

textinput.addEventListener('input', function() {
    const currentCount = this.value.length;
    

    charCount.textContent = `${currentCount} / ${limit}`;
    
    if (currentCount >= limit) {
        charCount.style.color = 'red';
    } else {
        charCount.style.color = 'black';
    }
});

