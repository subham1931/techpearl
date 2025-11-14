const nums = new Map([["a",1],["b",2]]);
nums.set("c",3);
console.log(nums.has("a"));
console.log(nums.size);
nums.delete("c");
nums.clear();

for(const [k,v] of nums){
    console.log(`${k} : ${v}`)
}