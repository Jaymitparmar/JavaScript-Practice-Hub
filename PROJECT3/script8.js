let num = [10, 20, 30, 40, 50, 60];
let sum = 0;

for (let i = 0; i < num.length; i++) {
    if (i % 2 == 0) {
        sum = sum + num[i];
    }
}

document.write("Sum of Even Index Elements = " + sum);