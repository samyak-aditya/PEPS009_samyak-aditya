function greet() {
  console.log("Hello");
}
function once(greet){
  let count=0;
  return function(){
    count++;
    if(count==1){
      greet();
    }
  }
}

let greetOnce = once(greet);

greetOnce(); // Hello
greetOnce(); // no output
greetOnce(); // no output