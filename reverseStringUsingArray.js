const st = "hanuma";
let arr = st.split("");
let reverse = [];
for(let i= arr.length-2; i>0;i++){
    reverse.push(arr[i]);
}
console.log(reverse.join(""))
