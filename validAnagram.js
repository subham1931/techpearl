//Brute force
// function Solution(s, t) {
//     return s.split("").sort().join("") === t.split("").sort().join("");
// }


//optimal
function Solution(s, t) {
    if (s.length !== t.length) return false;

    let map = new Map();

    for (let i of s) {
        if (map.has(i)) map.set(i, map.get(i) + 1);
        else map.set(i, 1);
    }

    for (let i of t) {
        if (!map.has(i)) return false;
        map.set(i, map.get(i) - 1);

        if (map.get(i) === 0) map.delete(i);
    }

    if (map.size > 0) return false;

    return true;
}

s = "anagram"
t = "nagaram"
console.log(Solution(s, t));