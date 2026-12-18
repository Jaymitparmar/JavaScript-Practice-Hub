
const count = document.querySelector("#count");

const increment = document.querySelector("#increment");

const decrement = document.querySelector("#decrement");

const total = document.querySelector("#total");

const cart = document.querySelector("#cart");

let price = 1499;

increment.addEventListener("click", () => {

    let counter = Number(count.innerText);

    if (counter < 16) {
        counter++;

        count.innerText = counter;

        total.innerText = counter * price;
    }

});

decrement.addEventListener("click", () => {

    let counter = Number(count.innerText);

    if (counter > 1) {
        counter--;

        count.innerText = counter;

        total.innerText = counter * price;
    }

});

cart.addEventListener("click", () => {

    alert("Product Added To Cart!");

});
