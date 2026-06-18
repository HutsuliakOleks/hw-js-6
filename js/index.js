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
let minConNumber = 1;
let maxConNumber = 10;
let totalCon = 0;
for (let i = 1; i <= maxConNumber; i = i + 1) {
  const numberCon = minConNumber * 7;
  totalCon = totalCon + numberCon;
  console.table("7 * " + i + " = " + totalCon);
}
let oddNumber = 0;
let evenNumber = 19;
while (oddNumber <= evenNumber) {
  oddNumber = oddNumber + 1;
  if (oddNumber % 3) {
    continue;
  }
  console.log(oddNumber);
}
