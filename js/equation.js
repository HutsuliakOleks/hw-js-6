let i = 0;
let n = 100;
while (i <= n) {
  i = i + 1;
  if (i % 8) {
    continue;
  }
  console.log(i);
}
