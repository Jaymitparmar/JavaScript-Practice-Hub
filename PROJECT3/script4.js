let num = [10, 25, 5, 40, 15];

let min = num[0];

for (let i = 1; i < num.length; i++) {
    if (num[i] < min) {
        min = num[i];
    }
}

document.write("Minimum Element = " + min);