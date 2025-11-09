function armstrongCal(number) {
  let result = 1;
  let sum = 0;
  const power = number.length;
  for (i = 0; i < number.length; i++) {
    result = number[i] ** power;
    sum += result;
    result = 1;
  }
  if (sum == number) {
    alert(`${number} is armstrong`);
  } else alert(`${sum} not ${number}`);
}
armstrongCal(prompt("Enter a number:"));
