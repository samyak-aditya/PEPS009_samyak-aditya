function greet() {
  console.log("Hello");
}
 

function once(greet) {
  let count =0;
   return function(){
    count++;
    if(count==1){
        greet();
    }
   }

}
const greetOnce = once(greet);

greetOnce(); 
greetOnce(); 
greetOnce(); 

