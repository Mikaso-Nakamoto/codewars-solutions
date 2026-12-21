// Kata: Vowel Count (7 kyu)
// URL: https://www.codewars.com/kata/54ff3102c1bad923760001f3

function getCount(str) {
  let sum = 0;
 for(let ch of str){
   if ("aeiou".includes(ch)){
     sum++
   }
 }
  return sum
}
