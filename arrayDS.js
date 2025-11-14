// const arr = [1, 2, 3, ];
// arr.push(4);
// arr.unshift(0)

// for (const i of arr) {
//     console.log(i);
// }

// arr.pop(); //last
// arr.shift();//first


//map,filter,reduce,concat,slice,splice

const arr = [1,2,3,4,5,6,7,8,9]
//forEach() used for iterating through the loop
// let newArr = arr.forEach((e) => e * e);
// console.log(newArr);

//map() retur an new array usidn for manupulating the array includes value,index,array
let newArr = arr.map((val,idx,arr) => val * val);
console.log(newArr);
// console.log(arr);

//find() returns value || undefined
// let ans = arr.find((val) => val == 10)
// console.log(ans);

//findIndex() returns index || -1
// let ans = arr.findIndex((val) => val == 10)
// console.log(ans);

//includes() retur true || false
// console.log(arr.includes(10));

//filter()

// let ans = arr.filter((val) => val % 2 == 0);
// console.log(ans);

//splice()
// let newArr = arr.slice(1,5);
// let newArr = arr.slice(5)
// console.log(newArr);

//reduce() 