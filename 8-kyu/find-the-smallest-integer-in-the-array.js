// Kata: Find the smallest integer in the array (8 kyu)
// URL: https://www.codewars.com/kata/55a2d7ebe362935a210000b2

function findSmallestInt(arr) {
let result = arr[0];
  for(let i = 0; i < arr.length; i++){
  if(arr[i] <= result){
    result  = arr[i]
  }
}
    return result
}
