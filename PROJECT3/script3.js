let num = [10, 25, 5, 40, 15];

let max = num[0];

for (let i = 1; i < num.length; i++) {
    if (num[i] > max) {
        max = num[i];
    }
}

document.write("Maximum Element = " + max);