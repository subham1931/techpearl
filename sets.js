const set = new Set([1,2,3]);
set.add(5);

set.delete(3);

for(const i of set){
    console.log(i);
}

console.log(`Size of set is ${set.size}`);

//return true or false
console.log(set.has(4));

set.clear();