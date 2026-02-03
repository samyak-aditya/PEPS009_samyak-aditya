var hasGreeted = false;

function once() {
    hasGreeted = true
}

function greet() {
    if(hasGreeted === false) {
        console.log("hello there")
    }

    once()

}

greet()
greet()
greet()