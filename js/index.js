let number = 1;
let maxNumber = 10;
while (number <= maxNumber) {
    console.log(number);
    number = number + 1;
}
for (let i = 2; i <= 20; i += 2) {
    if (i % 2) {
        continue;
    }
    console.log(i);
}
const minConNumber = 1;
const maxConNumber = 10;
let totalCon = 0;
for (let i = 1; i <= maxConNumber; i = i + 1) {
    const numberCon = minConNumber * 7;
    totalCon = totalCon + numberCon;
    console.log(totalCon);
}
let oddNumber = 1;
let evenNumber = 20;
for (let i = 1; i <= evenNumber; i = i + oddNumber) {
  if (i % 3) {
    continue;
  }
  console.log(i);
}
