// Kata: Sort the odd (6 kyu)
// URL: https://www.codewars.com/kata/578aa45ee9fd15ff4600090d

function sortArray(array) {
  let odds = [];
 for(let i = 0; i<array.length;i++){
   if(array[i] % 2 !== 0){
     odds.push(array[i])
   }
 }
 odds.sort((a,b) => a - b);
for (let j = 0; j < array.length; j++){
  if( array[j] % 2 !== 0){
    array[j] = odds.shift();
  }
}
  return array;


}
