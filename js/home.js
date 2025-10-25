// home js


var welcomeName = document.getElementById("welcomeName")
var loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))

if (loggedInUser) {
    welcomeName.innerHTML = `Welcome <span class="text-danger">${loggedInUser.name}</span>`
    // console.log(loggedInUser);
    // console.log(loggedInUser.name);
} else {
    
    window.location.href = "index.html"
}