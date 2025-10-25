var signupNameInput = document.getElementById("signupName")
var signupEmailInput = document.getElementById("signupEmail")
var signupPasswordInput = document.getElementById("signupPassword")
var exist = document.getElementById("exist")
var signupBtn = document.getElementById("signupBtn")

var users = JSON.parse(localStorage.getItem("Myusers")) || []

// regex

var regex = {
    signupName: {
        value: /^[A-Z][a-z]{2,}/,
        isValid: false
    },
    signupEmail: {
        value: /^[a-zA-Z0-9._%+-]+@(yahoo|gmail)\.[a-zA-Z]{2,}$/,
        isValid: false
    },
    signupPassword: {
        value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/,
        isValid: false
    }

}
signupNameInput.addEventListener("input", function () {
    validSignupInput(signupNameInput)
})
signupEmailInput.addEventListener("input", function () {
    validSignupInput(signupEmailInput)
})
signupPasswordInput.addEventListener("input", function () {
    validSignupInput(signupPasswordInput)
})

signupBtn.addEventListener("click", function () {
    register()
})

function register() {
    if (regex.signupName.isValid && regex.signupEmail.isValid && regex.signupPassword.isValid) {

        for (var i = 0; i < users.length; i++) {
            if (users[i].email === signupEmailInput.value) {
                exist.innerHTML = `<span class="text-danger">Email already exists!</span>`

                return //to stop the entire function //break => only exits the loop, but the code continues running
            }
        }


        var registerUser = {
            name: signupNameInput.value,
            email: signupEmailInput.value,
            password: signupPasswordInput.value
        }

        users.push(registerUser)
        localStorage.setItem("Myusers", JSON.stringify(users))
        exist.innerHTML = `<span class="text-success">Success</span>`
        window.location.href = "index.html" 

        console.log(users);
        clearForm()

    } else {
        exist.innerHTML = `<span class="text-danger">All inputs is required</span>`

    }

}

function validSignupInput(element) {
    elementInput = element
    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
        element.nextElementSibling.classList.replace("d-block", "d-none")

    }
    else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
        element.nextElementSibling.classList.replace("d-none", "d-block")

    }
    if (element.value == "") {
        element.classList.remove("is-valid")
        element.classList.remove("is-invalid")
    }


}

function clearForm() {
    signupNameInput.value = ""
    signupEmailInput.value = ""
    signupPasswordInput.value = ""
    signupNameInput.classList.remove("is-valid")
    signupEmailInput.classList.remove("is-valid")
    signupPasswordInput.classList.remove("is-valid")

}