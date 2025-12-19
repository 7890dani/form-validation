const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");


form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    validateInputs();
})


function setError(element, message) {
    const inputControl = element.parentElement;
    const displayError = inputControl.querySelector(".error");

    displayError.innerHTML = message;
    inputControl.classList.add("error");
    inputControl.classList.remove("success");
}

function setSuccess(element) {
    const inputControl = element.parentElement;
    const displayError = inputControl.querySelector(".error");

    displayError.innerHTML = "";
    inputControl.classList.add("success");
    inputControl.classList.remove("error");
}


function validateInputs() {
    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();

if(nameValue === ""){
        setError(name, "Name is required");
    }
    else {
        setSuccess(name);
    }

    if(emailValue === ""){
        setError(email, "Email is required");
    }
    else {
        setSuccess(email);
    }

    if(passwordValue === ""){
        setError(password, "Password is required");
    }
    else if(passwordValue.length < 8){
        setError(password, "Password should be more than 8 characters");
    }
    else {
        setSuccess(password);
    }

    if(password2Value === ""){
        setError(password2, "Please confirm your password")
    }
    else if(password2Value !== passwordValue){
         setError(password2, "Password does not match")
    }
    else {
        setSuccess(password2);
    }
}










