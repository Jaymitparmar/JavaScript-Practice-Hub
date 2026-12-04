(function greetings(){
    console.log("Hello Normal Function");
    
})();

(function (){
    console.log("Hello Anonymous Function");
    
})();


(() =>{
    console.log("Hello Arrow Function");
    
})();

let ans = (function addition(a,b){
    return a+b;
})(10,20);

console.log(ans);
