const form = document.getElementById("contact-form");
const inputName = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputMessage = document.getElementById("message");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorMessage = document.getElementById("error-message");
const messageSent = document.getElementById("message-sent");


if (form){
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let formularioValido = true;

    errorName.textContent = "";
    if (inputName.value.trim() === "") {
        errorName.textContent = "El campo nombre no puede estar vacío.";
        formularioValido = false;
    }

    errorEmail.textContent = "";
    if(inputEmail.value.trim() === "") {
        errorEmail.textContent = "El campo email no puede estar vacío.";
        formularioValido = false;
    } else if(!inputEmail.value.trim().includes("@") || !inputEmail.value.trim().includes(".")) {
        errorEmail.textContent = "Por favor, ingrese un email válido.";
        formularioValido = false;
    }

    errorMessage.textContent = "";
    if(inputMessage.value.trim() === "") {
        errorMessage.textContent = "El campo mensaje no puede estar vacío.";
        formularioValido = false;
    }

    if(formularioValido) {
        messageSent.textContent = "¡Mensaje enviado con éxito!"
    }
})
}

