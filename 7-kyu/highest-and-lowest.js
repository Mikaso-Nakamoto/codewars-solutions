// Kata: Highest and Lowest (7 kyu)
// URL: https://www.codewars.com/kata/554b4ac871d6813a03000035

function highAndLow(numbers){
  let result = numbers.split(" ");
  let max = result[0];
  let min = result[0];
  for (let i = 0; i < result.length; i++){
    let num = Number(result[i]);
    if(num > max){
      max = result[i]
    }
    if(num < min){
      min = result[i]
    }
  }
  return `${max} ${min}`;

}
