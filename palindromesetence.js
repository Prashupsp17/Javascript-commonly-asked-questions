
const s = "a man a plan a canal panama";

function palindrome(s){
    let left = 0;
  let right = s.length-1;

  while(left < right){
    if(s[left] === " "){
      left++;
      continue;
    }
    if(s[right] === " "){
      right--;
      continue;
    }
    if(s[left] !== s[right]){
      return false;
    }else{
      left++;
      right--;
    }
  }
  return true;
}
console.log(palindrome(s))

