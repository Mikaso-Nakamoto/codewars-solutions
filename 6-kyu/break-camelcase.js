// Kata: Break camelCase (6 kyu)
// URL: https://www.codewars.com/kata/5208f99aee097e6552000148

function solution(string) {
  let res = "";
 for(let ch of string){
   if(ch === ch.toUpperCase()){
     res += " " + ch
   }
   else {
  res += ch;
  }

 }
     return res
}
