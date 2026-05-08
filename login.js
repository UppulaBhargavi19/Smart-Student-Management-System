function login() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();



    if (username === "" || password === "") {

        alert("Please Enter Username and Password");

        return;
    }



    if (username === "admin" &&
        password === "1234") {

        alert("Login Successful");

        window.location.href = "index.html";
    }
    else {

        alert("Invalid Username or Password");
    }
}