
let str = "typescript";
function hasAllUniqueCharacters() {
    const encounteredChars = new Map<string, Boolean>();
    for (const char of str) {
      if (encounteredChars.get(char)) 
        return false;
      encounteredChars.set(char, true);
    }
    return true;
  }
  function getCountOfEachCharacters() {
    const encounteredChars = new Map<string, Number>();
    for (const char of str) {
      if (encounteredChars.get(char)) {
        let n =encounteredChars.get(char);
        let a:Number =1;
        encounteredChars.set(char, n+a);
      }
       else{
        encounteredChars.set(char, 1);
       } 
     
    }
    console.log(encounteredChars);
  }
  console.log(hasAllUniqueCharacters())
  function hasAllUniqueCharacters2() {
    for (let i = 0; i < str.length; i++) {
      for (let j = i + 1; j < str.length; j++) {
        if (str.charAt(i) === str.charAt(j)) return false;
      }
    }
    return true;
  }
  console.log(hasAllUniqueCharacters2())
