function once(fn) {
  let flag = false;
  return function () {
    if (!flag) {
      flag = true;
      fn();
    }
  };
}

function greet(){
  console.log("hello");
}
const greetOnce = once(greet);

greetOnce(); 
greetOnce(); 
greetOnce();