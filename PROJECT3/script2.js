let num = [10, 50, 20, 80, 30, 60];

let largest = num[0];

for (let i = 0; i < num.length; i++) {
    if (num[i] > largest) {
        largest = num[i];
    }
}

document.write("Largest Element = " + largest);