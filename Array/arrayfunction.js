let numbers =[10,20,30,40,50];

let fruits = ["Apple","Kiwi","Banana","Orange","Mango"]

console.log(numbers);

numbers.push(60);

console.log(numbers);

numbers.pop();
numbers.pop();


console.log(numbers);


numbers.unshift(200);
numbers.unshift(222);

console.log(numbers);

numbers.shift();
numbers.shift();


console.log(numbers);

console.log(numbers.toString());


console.log(numbers.at(3));

console.log(numbers.join("/"));

console.log(numbers.concat(fruits));


console.log(fruits);

console.log(fruits.copyWithin(2,0));

console.log(fruits);


let materix =[[10,20],30,40,[1000,200]]

console.log(materix.flat());


console.log(numbers.slice(2,4));

console.log(numbers);

numbers.splice(1,1);


console.log(numbers);
let arr = [10, 20, 30, 40, 50];

arr.forEach(function(value) {
    console.log(value);
});




let ans = arr.map(function(value) {
    return value * 2;
});

console.log(ans);



let a= arr.filter(function(value) {
    return value > 20;
});

console.log(a);