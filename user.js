async function displayData() {

    let res = await fetch("https://user-adminportal-api.onrender.com/student")

    try {
        if (!res.ok) {
            throw new Error("data not getting...");

        }
        let data = await res.json()
        show(data)

    } catch (error) {

    }

}

async function show(data) {

    let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map(student => {
        return `
        
        <p>Name : ${student.name}</p>
        <img src='${student.image}'>
        `
    }).join("")

    container.append(item)

}

displayData()