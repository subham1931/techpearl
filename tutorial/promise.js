const data = {
    name: "Subham",
    age: 24
}

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(data)
        }, 2000);
    })
}

fetchData().then(
    (e) => console.log(e.name)
).catch(
    err => console.log(err)

)