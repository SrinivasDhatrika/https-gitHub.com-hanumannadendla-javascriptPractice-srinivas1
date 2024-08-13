/**
 * Reverse sentence
 */
const st = "I am attending playwrigt session";
let arr = st.split(" ");
let reverse = "";
for(let i=0;i<arr.length;i++) {
    reverse =arr[i]+" "+reverse;
}
console.log(reverse);

/**
 * Print the length of each string
 */

for(let i=0;i<arr.length;i++) {
    console.log(arr[i]+"="+arr[i].length);
}

/**
 * Reverse the characters in a string
 */

let stb = "typescript";
reverse ="";
for(let i=0;i<stb.length;i++) {
    reverse = stb[i]+reverse;
}
console.log(reverse);
