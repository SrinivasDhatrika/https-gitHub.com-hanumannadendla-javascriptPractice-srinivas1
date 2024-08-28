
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
