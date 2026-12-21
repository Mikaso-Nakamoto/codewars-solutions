// Kata: You only need one - Beginner (8 kyu)
// URL: https://www.codewars.com/kata/57cc975ed542d3148f00015b

function check(a, x) {
  for(let i=0; i < a.length; i++)
    if(a[i] === x){
      return true
    }
    return false
}
