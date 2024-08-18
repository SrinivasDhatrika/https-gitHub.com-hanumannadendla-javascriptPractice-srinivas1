/**
 * remove duplicates from string
 */
function removeduplicatesUsingSet() {
    let ac = "typescriptaaaaaaaaac".split("");
    let result = [...new Set(ac)]
    console.log(result.join(""));
}
removeduplicatesUsingSet();

/**
 * remove duplicates using forloop
 */
console.log('...................................');
function removeduplicateUsingForLoop() {
    let arr = "typescriptaaaaaaaaac";
    let result = "";
    for (let i = 0; i < arr.length; i++) {
        if (!(result.includes(arr.charAt(i)))) {
            result = result + arr.charAt(i);
        }
    }
    console.log(result);
}
removeduplicateUsingForLoop()

/**
 * Separate the char, numbers and special chars
 */
console.log('...................................');
function separateNumAndAlpha() {
    let st = "t1@yp3es@cri23%pta$aasd3aaa%aa2#ac";
    let char = '';
    let num = '';
    let special = '';
    for (let i = 0; i < st.length; i++) {
        if (st.charAt(i).match('[a-zA-Z]')) {
            char = char + st.charAt(i);
        } else if (st.charAt(i).match('[0-9]')) {
            num = num + st.charAt(i);
        } else {
            special = special + st.charAt(i);
        }
    }
    console.log(char, num, special);
}
separateNumAndAlpha();

/**
 * Reverse string without changing the special char position
 */
console.log('...................................');
function reverseStringWithoutChangingSpecialChar() {
    let st = "t#p@scr*pt";
    let c = st.split("");
    let temp = ' ';
    let max = st.length - 1;
    let min = 0;
    while (min != max) {
        if (c[min].match('[a-zA-Z]') && c[max].match('[a-zA-Z]')) {
            temp = c[max];
            c[max] = c[min];
            c[min] = temp;
            min++;
            max--;
        }
        else if (!st.charAt(max).match('[a-zA-Z]')) {
            max--;

        } else {
            min++;
        }
    }
    console.log(c.join(""));
}
reverseStringWithoutChangingSpecialChar()

