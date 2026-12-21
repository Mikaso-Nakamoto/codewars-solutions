// Kata: Odd or Even? (7 kyu)
// URL: https://www.codewars.com/kata/5949481f86420f59480000e7

function oddOrEven(array) {
  let sum = 0;
  for(let i = 0; i < array.length; i++){
    sum += array[i];
  }
  if(sum % 2 === 0 || array.length === 0){
    return(`even`)
  }
  return(`odd`)
}
