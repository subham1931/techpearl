function solution(st) {
    st = st.toLowerCase().replace(/\W/g, "");
    let revStr = st.split("").reverse().join("");

    return revStr === st;
}

console.log(solution("racecar"));
console.log(solution("A man, a plan, a canal, Panama"));
