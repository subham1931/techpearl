////get the squre

// let nums = [2,3,4];

// let ans = nums.map((e) => e * e)
// console.log(ans);

////covert  number to string
// let nums = [1,2,3,4,5]
// let ans = nums.map((e) => String(e))
// console.log(ans);

//extract name

// const users = [
//   { name: "Subham", age: 24 },
//   { name: "Rohit", age: 30 },
//   { name: "Priya", age: 22 }
// ];

// let ans = users.map((e) => e.name);
// console.log(ans);

////get lenght of element
// let data =  ["apple", "banana", "cherry"]
// let ans = data.map((val) => val.length);
// console.log(ans);


////Add 10 to each number only if it’s even
// const data = [1, 2, 3, 4]
// let ans = data.map((val) => (val % 2) === 0 ? val + 10 : val)
// console.log(ans);

////capitalize first letter of all word
// const names = ["subham", "rohit", "priya"];
// let ans = names.map((val) => val.charAt(0).toUpperCase() + val.slice(1));
// console.log(ans);

////Append index to each element
// let data = ["a", "b", "c"]
// let ans = data.map((e,idx) => `${e}-${idx}`)
// console.log(ans);

////Extract full name
const people = [
  { first: "Subham", last: "Nayak" },
  { first: "Rohit", last: "Sharma" }
];


let ans = people.map((e) => `${e.first} ${e.last}`)
console.log(ans);