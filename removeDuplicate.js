function replace(sentence, character, index) {
    return sentence.substr(0, index) + character + sentence.substr(index + 1);
}

function Solution(sentence) {
    let arr = new Set([]);
    let wp = 0, rp = 0;

    while(rp < sentence.length){
        if(!arr.has(sentence[rp])){
            arr.add(sentence[rp]);
            sentence =replace(sentence,sentence[rp],wp);
            wp++;
        }
        rp++
    }
    return sentence.substr(0,wp);
}

console.log(Solution("hello world"));
