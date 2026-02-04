function once(fn) {
  let b = false;

  return function () {
    if (b==false) {
      b = true;
      fn();
    }
  };
}

function greet() {
  console.log("Hello");
}

const greetOnce = once(greet);

greetOnce(); // Hello
greetOnce(); // no output
greetOnce(); // no output