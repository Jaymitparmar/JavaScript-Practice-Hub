const addition =(a,b) => a+b;

const multiplication = function(a,b,c){
   return a*b*c;
}

console.log(addition(25,10));
console.log(multiplication(10,20,30));







function greetings(){
   console.log("Welcome to My City");
   
}


function sum(a=0 ,b=0){
      console.log("Sum :", a+b);
      
}

function cube(){
      let num =5;

      return num * num * num;
}

function login(email,password ){

   return email === "abc@gmail.com"  && password === "Abc@123963";
}

greetings();

sum(35,59);

let ans = cube();

console.log(cube());

if(login("abc@gmail.com", "Abc@123963"))
   alert("Login successfully");
else
   alert("Login Faild")


function shyam(){
   console.log("I am Shyam");
   
}

function ram(){
   console.log("I am Ram");

   shyam();
   
}

ram();

function createCounter(){
   let count = 0;

   function increment(){
      count++;
      console.log(count);
            
   }
   return increment;

}

createCounter();

let fun = createCounter();

console.log(fun());;
console.log(fun());;
console.log(fun());;


function greet(ccity){
   console.log("Welcome to",city());
   
}

greet(() => "Ahemdabad")