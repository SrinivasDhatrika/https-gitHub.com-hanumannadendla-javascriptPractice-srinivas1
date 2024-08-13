/**
 * map initilization with some values and inserting values to map
 */
let map = new Map([[1,5],[5,8],[3,2]]);
map.set(4,2);
map.set(5,4);
map.set(9,4);
map.set(2,4);
console.log('final map..'+map)

/**
 * Deleting keys from map
 */
map.delete(5);

for(let [key,value] of map){
    console.log(key+"="+value);
}

/**
 * Sort map by keys
 */
console.log('......sort by key.......')
let result =[...map.entries()].sort();
console.log(result);
console.log('---------------------------')
/**
 * sort by values
 */
console.log('......sort by value.......')
result = [...map.entries()].sort((a,b)=>a[1]-b[1]);
console.log(result);
console.log('---------------------------')

/**
 * Sort object based on some value
 */
console.log('..........sort object parameters.......');
const users = [
    {
        "name":"hanuma",
        "age": 31,
        "height": 5.8,
        "weight": 80
    },
    {
        "name":"venu",
        "age": 26,
        "height": 5.1,
        "weight": 59
    },
    {
        "name":"kavya",
        "age": 4,
        "height": 3,
        "weight": 15
    },
    {
        "name":"navaneeth",
        "age": 6,
        "height": 3.5,
        "weight": 17
    },
    {
        "name":"gopi",
        "age": 76,
        "height": 7.1,
        "weight": 70
    },
]

let result_o = [...users].sort((a,b)=> {
    if(a.name < b.name) { return -1; }
    if(a.name > b.name) { return 1; }
    return 0;
})
console.log(result_o)
console.log('........................')









