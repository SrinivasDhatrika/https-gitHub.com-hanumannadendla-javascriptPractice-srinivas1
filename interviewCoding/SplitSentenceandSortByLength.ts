/**
 * Split sentence  and sort by word length
 */

let sen = "i am learning typescript basics";

sen.split(" ").sort((a,b)=>a.length-b.length).forEach((a)=>{
    console.log(a,a.length)
})
