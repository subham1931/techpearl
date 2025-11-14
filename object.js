// const { use } = require("react");

const user = {
  name: "Subham",
  age: 25,
  role: "Frontend Developer",
  isActive: true
};

console.log(user.name);
console.log(user["role"]);

user.city = "Bangalore";

delete user.isActive;

//Object.keys() .values() .entries();