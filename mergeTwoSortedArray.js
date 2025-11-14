function mergeArray(a1, a2) {
    const merge = [];
    let i = 0;
    let j = 0;

    while (i < a1.length && j < a2.length) {
        if (a1[i] < a2[j]) {
            merge.push(a1[i]);
            i++;
        } else {
            merge.push(a2[j]);
            j++;
        }
    }

    while (i < a1.length) {
        merge.push(a1[i]);
        i++;
    }

    while (j < a2.length) {
        merge.push(a2[j]);
        j++;
    }

    return merge;
}

const arr1 = [1, 3, 5, 7];
const arr2 = [2, 4, 6, 8, 10];
console.log(mergeArray(arr1, arr2));
