/**
 * remove duplicates from string
 */
function removeduplicatesUsingSet(){
    let ac ="typescriptaaaaaaaaac".split("");
    let result = [...new Set(ac)]
    console.log(result.join(""));
}
removeduplicatesUsingSet();

/**
 * remove duplicates using forloop
 */
function removeduplicateUsingForLoop(){
    let arr ="typescriptaaaaaaaaac";
    let result="";
    for(let i=0;i<arr.length;i++){
        if(!(result.includes(arr.charAt(i)))){
            result=result+arr.charAt(i);
        }
    }
    console.log(result);
}
removeduplicateUsingForLoop()

/**
 * Separate the char, numbers and special chars
 */

function separateNumAndAlpha(){
    let st ="t1@yp3es@cri23%pta$aasd3aaa%aa2#ac";
    let char = '';
    let num = '';
    let special = '';
    for(let i=0;i<st.length;i++){
        if(st.charAt(i).match('[a-zA-Z]')){
            char =char+st.charAt(i);
        }else if(st.charAt(i).match('[0-9]')){
            num = num+st.charAt(i);
        }else{
            special =special+st.charAt(i);
        }
    }
    console.log(char, num, special);
}
separateNumAndAlpha();

/**
 * Reverse string without changing the special char position
 */
function reverseStringWithoutChangingSpecialChar(){
    let st ="t#p@scr*pt";
    let str = st.split(" ");
    for(let i=str.length-1,k=0;i>=0;i++){
    
    }
}

