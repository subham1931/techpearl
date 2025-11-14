// // function getBirthYear() {
// //     return new Date().getFullYear() - this.age;
// // }

// function obj(fname, lnname, age) {
//     const user = {
//         fname,
//         lnname,
//         age,
//         // getAge() {
//         //     return new Date().getFullYear() - age;
//         // }
//         getBirthYear: obj.commonMethods.getBirthYear
//     }
//     return user;
// }

// obj.commonMethods = {
//     getBirthYear() {
//         return new Date().getFullYear() - this.age;
//     }
// }

// const user1 = obj("subham", "nayak", 24)
// console.log(user1);
// console.log(user1.getBirthYear());


function CreateUser(fname, lname, age) {
    this.fname = fname;
    this.lname = lname;
    this.age = age;
}

CreateUser.prototype.getBirthYear = function () {
    return new Date().getFullYear() - this.age;
}

const user1 = new CreateUser("subham", "nayak", 24)
console.log(user1.getBirthYear());


