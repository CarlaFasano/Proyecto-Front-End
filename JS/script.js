const form = document.getElementById("contact-form");
const inputName = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputMessage = document.getElementById("message");
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorMessage = document.getElementById("error-message");
const messageSent = document.getElementById("message-sent");
const buttons = document.querySelectorAll(".all-products__button");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const clearButton = document.getElementById("cart-clear");
let cart = JSON.parse(localStorage.getItem("cart")) || []; //Intenta leer lo guardado. Si no hay nada, empieza con un array vacío.

function renderCart() { //"dibuja" el carrito
    cartList.textContent = ""; //Sirve para vaciar la lista y volver a mostrarla actualizada, con el fin de evitar elementos duplicados.
    let total = 0;

    cart.forEach(product => {
        const li = document.createElement("li");
        li.textContent = product.name + " - $" + product.price + " x" + product.quantity;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.classList.add("cart__remove");
        removeButton.dataset.id = product.id;
        removeButton.textContent = "X";

        removeButton.addEventListener("click", function(event) {
            if (product.quantity > 1){
                product.quantity--;
            } else {
                cart = cart.filter(item => item.id !== product.id); //Recorre cart y arma un array nuevo con productos distintos al seleccionado.
            }
            saveCart();
            renderCart();
        });

        li.appendChild(removeButton);
        cartList.appendChild(li);
        total += product.price * product.quantity;
    });
    cartTotal.textContent = total;
}

function saveCart () {
    localStorage.setItem("cart", JSON.stringify(cart));
}

if (cartList) { //Dibuja lo guardado al cargar la página.
    renderCart();
}



if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let formularioValido = true;

        errorName.textContent = "";
        if (inputName.value.trim() === "") {
            errorName.textContent = "El campo nombre no puede estar vacío.";
            formularioValido = false;
        }

        errorEmail.textContent = "";
        if (inputEmail.value.trim() === "") {
            errorEmail.textContent = "El campo email no puede estar vacío.";
            formularioValido = false;
        } else if (!inputEmail.value.trim().includes("@") || !inputEmail.value.trim().includes(".")) {
            errorEmail.textContent = "Por favor, ingrese un email válido.";
            formularioValido = false;
        }

        errorMessage.textContent = "";
        if (inputMessage.value.trim() === "") {
            errorMessage.textContent = "El campo mensaje no puede estar vacío.";
            formularioValido = false;
        }

        if (formularioValido) {
            messageSent.textContent = "¡Mensaje enviado con éxito!"
        }
    })
}

buttons.forEach(button => { //Botón de "agregar al carrito"
    button.addEventListener("click", function (event) {
        const product = {
            id: event.currentTarget.dataset.id,
            name: event.currentTarget.dataset.name,
            price: Number(event.currentTarget.dataset.price)
        };

        const existing = cart.find(item => item.id === product.id);

        if(existing) {
            existing.quantity++;
        } else {
            product.quantity = 1;
            cart.push(product);
        }
        saveCart();
        renderCart();
    });
});

clearButton.addEventListener("click", function() { //Botón de "vaciar carrito"
    cart = [];
    saveCart();
    renderCart();
});