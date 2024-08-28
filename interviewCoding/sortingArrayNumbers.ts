let a = [1, 4, 2, 5, 3];
let sorted = [];
let tempVar, num;
//using for loop
for (let i = 0; i < a.length; i++) {
    for (let j = i+1; j < a.length; j++) {
        if (a[i] > a[j]) {
            tempVar = a[j];
            a[j] = a[i];
            a[i] = tempVar;
        }
    }
}
console.log(a)
a = [1, 4, 2, 5, 3];
//using default method in typescript ascending order
let b = a.sort((a, b) => a - b);
console.log(b);

//using default method in typescript decenting order
b = a.sort((a, b) => b - a);
console.log(b);

//sort array characters
let s = ['b','c','1','a','f']
let c=s.sort(function(a, b){
    if(a < b) { return -1; }
    if(a > b) { return 1; }
    return 0;
});
console.log(c)

//sort array strings
let d = ['ba','Aa','aS','fS']
let ca=d.sort(function(a, b){
    if(a < b) { return -1; }
    if(a > b) { return 1; }
    return 0;
});
console.log(ca)

//sort by word length  in the sentence
function sortByWordLength(){
    let sen ="I am learning typescript from google";
    let df = sen.split(" ").sort(function(a, b){
        if(a.length < b.length) { return -1; }
        if(a.length > b.length) { return 1; }
        return 0;
    });
    console.log(df.join(" "));
}
sortByWordLength();





