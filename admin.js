
async function fetchData() {
    let res = await fetch("https://user-adminportal-api.onrender.com/student")
    try {
        if (!res.ok) {
            throw new Error("something went wrong");

        }

        let data = await res.json()
        showData(data);
    } catch (error) {
        console.log(error.message)
    }

}

async function showData(data) {
    let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map((student) => {
        return `
           <p> Id : ${student.id}</p>
           <p>Name : ${student.name}</p>
           <button id='deletebtn${student.id}'>Delete</button>
           <button id='editbtn${student.id}'>Edit</button>
        `
    }).join("")
    container.appendChild(item)


    data.forEach(student => {
        let delbtn = document.getElementById(`deletebtn${student.id}`)
        let editbtn = document.getElementById(`editbtn${student.id}`)
        delbtn.onclick = () => {
            deleteData(student.id);
        }
        editbtn.onclick = () => {
            editData(student.id)
        }

    });




}



//delete data

async function deleteData(id) {
    let res = await fetch(`https://user-adminportal-api.onrender.com/student/${id}`, { "method": "DELETE" })
    try {

        if (!res.ok) {
            throw new Error("something went wrong...");

        }
        alert("data deleted successfully...")

    } catch (error) {
        console.log(error.message)
    }

}


//edit data


async function editData(id) {

    let studentId = document.getElementById("id")
    let studentName = document.getElementById("name")
    let image = document.getElementById("image")

    let res = await fetch(`https://user-adminportal-api.onrender.com/student/${id}`)
    try {
        if (!res.ok) {
            throw new Error("Data not getting into input fields");

        }
        let data = await res.json()
        studentId.value = data.id
        studentName.value = data.name
        image.value = data.image


    } catch (error) {
        console.log(error.message)
    }

}


async function saveData() {

    let studentId = document.getElementById("id").value
    let studentName = document.getElementById("name").value
    let image = document.getElementById("image").value
    let obj = {
        "name": studentName,
        "image": image
    }

    let stMethod = studentId ? "PUT" : "POST";
    const URL = studentId ? `https://user-adminportal-api.onrender.com/student/${studentId}` : "https://user-adminportal-api.onrender.com/student"

    let res = await fetch(URL, {
        "method": stMethod,
        "headers": {
            "Content-Type": "application/json"
        },
        "body": JSON.stringify(obj)
    })

    try {

        if (!res.ok) {
            throw new Error("Data not Updated");

        }

        alert("data updated successfully...")

    } catch (error) {
        console.log(error.message)
    }


}

document.addEventListener("DOMContentLoaded", fetchData)