// Kata: Shortest Word (7 kyu)
// URL: https://www.codewars.com/kata/57cebe1dc6fdc20c57000ac9

function findShort(s){
 let words = s.split(" ");
 let min = words[0].length;
 for (let i = 0; i < words.length; i++){
   if(words[i].length < min){
     min = words[i].length
   }
 }
 return(min)

}
