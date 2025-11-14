function cook(i1, i2, i3) {
    console.log(`${this.name} is having meal ${i1} ,${i2}, ${i3}`);
}

const details = {
    name: "Subham"
}

//Call invokes  function immediatly with this set to thisArg and accepts arguments one by one
// cook.call(details, "rice", "water", "sweets")

//Call invokes  function immediatly with this set to thisArg and accepts arguments in array
// cook.apply(details, ["rice", "water", "sweets"])

//Bind() return an method with this set to thisArg and anny present argument but does't invoke immediately.
const cookforSubham = cook.bind(details,"rice","water","sweets")

cookforSubham()
