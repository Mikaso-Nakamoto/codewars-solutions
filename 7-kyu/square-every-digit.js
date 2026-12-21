// Kata: Square Every Digit (7 kyu)
// URL: https://www.codewars.com/kata/546e2562b03326a88e000020

function squareDigits(num){
 let stn = String(num);
  let result = "";
  for( let n of stn){
    let nc = Number(n)
    result += nc * nc
  }
  let result100proc = Number(result)
 return result100proc
}
