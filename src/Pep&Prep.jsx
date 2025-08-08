
function countSubstrings(s, c) {//Input: s = "abada", c = "a"
  
  const stack = [];  //a // stack.length = 1
                    // aa // stack.length = 2
                    // aaa // stack.length = 3
  let count = 0;      // 1 // 3 // 6
  for (let i = 0; i < s.length; i++) {
    if (s[i] === c) {                 
       count += stack.length + 1;  // Add all new substrings count
      // 0  +=  0 + 1
      // 1 += 1 + 1
       stack.push(i);                 
  }

  return count;  
}
}