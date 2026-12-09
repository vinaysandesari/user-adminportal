function userLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "user" && password === "user123") {

        window.location.href = "./user.html";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password";

    }
}