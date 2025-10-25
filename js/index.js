
// login js

var loginEmailInput = document.getElementById("loginEmail")
var loginPasswordInput = document.getElementById("loginPassword")

var incorrect = document.getElementById("incorrect")

var loginBtn = document.getElementById("loginBtn")


var users = JSON.parse(localStorage.getItem("Myusers")) || []

loginBtn.addEventListener("click", function () {
    login()
})

function login() {
    var loginUser = {
        email: loginEmailInput.value,
        password: loginPasswordInput.value
    }

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === loginUser.email && users[i].password === loginUser.password) {
            incorrect.innerHTML = `<span class="text-success">Login successful</span>`
            window.location.href = "home.html"
            localStorage.setItem("loggedInUser", JSON.stringify(users[i]))
            return
        }
        else {
            incorrect.innerHTML = `<span class="text-danger">Invalid email or password</span>`
        }
    }
    // console.log(users[i]);
    // console.log(users[i].email);
    // console.log(loginUser.email);

}







