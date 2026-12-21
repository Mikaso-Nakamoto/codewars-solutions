// Kata: Remove String Spaces (8 kyu)
// URL: https://www.codewars.com/kata/57eae20f5500ad98e50002c5

function noSpace(x){
let str = "";
 let char = " ";
  for(let i = 0; i <x.length; i++ ){
    if(x[i] !== char ) str += x[i];
  }
  return str
}
