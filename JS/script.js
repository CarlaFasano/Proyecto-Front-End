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
const cartPanel = document.getElementById("cart-panel");
const cartClose = document.getElementById("cart-close");
const cartOpen = document.getElementById("cart-open");
const apiProducts = document.getElementById("api-products");
const toast = document.getElementById("toast");
let cart = JSON.parse(localStorage.getItem("cart")) || []; //Intenta leer lo guardado. Si no hay nada, empieza con un array vacío.

function renderCart() { //Función que "dibuja" el carrito
    cartList.textContent = ""; //Sirve para vaciar la lista y volver a mostrarla actualizada, con el fin de evitar elementos duplicados.
    let total = 0;

    cart.forEach(product => {
        const li = document.createElement("li");
        const span = document.createElement("span");

        const controls = document.createElement("div");
        controls.classList.add("cart__controls");

        const minusButton = document.createElement("button");
        minusButton.type = "button";
        minusButton.classList.add("cart__minus");
        minusButton.textContent = "-";

        const productQuantity = document.createElement("span");
        productQuantity.classList.add("cart__quantity");
        productQuantity.textContent = product.quantity;

        const plusButton = document.createElement("button");
        plusButton.type = "button";
        plusButton.classList.add("cart__plus");
        plusButton.textContent = "+";

        controls.appendChild(minusButton);
        controls.appendChild(productQuantity);
        controls.appendChild(plusButton);

        span.textContent = product.name;
        span.classList.add("cart__item-text");

        const productPrice = document.createElement("span");
        productPrice.classList.add("cart__price");
        productPrice.textContent = "$" + (product.price * product.quantity).toFixed(2);

        plusButton.addEventListener("click", function () {
            product.quantity++;
            saveCart();
            renderCart();
        });

        minusButton.addEventListener("click", function () {
            if (product.quantity > 1) {
                product.quantity--;
            } else {
                cart = cart.filter(item => item.id !== product.id); //Recorre cart y arma un array nuevo con productos distintos al seleccionado.
            }
            saveCart();
            renderCart();
        });

        li.appendChild(span);
        li.appendChild(productPrice)
        li.appendChild(controls);
        cartList.appendChild(li);
        total += product.price * product.quantity;
    });
    cartTotal.textContent = total.toFixed(2);
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(item) {
    const existing = cart.find(cartItem => cartItem.id === item.id);

    if (existing) {
        existing.quantity++;
    } else {
        item.quantity = 1;
        cart.push(item);
    }
    saveCart();
    renderCart();
    cartPanel.classList.add("cart--open");

    toast.textContent = "Producto agregado correctamente";
    toast.classList.add("toast--visible");

    setTimeout(function () {
        toast.classList.remove("toast--visible");
    }, 2000);
}

async function loadApiProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        data.forEach(product => {
            const article = document.createElement("article");
            article.classList.add("all-products__item");

            const image = document.createElement("img");
            image.classList.add("all-products__picture");
            image.src = product.image;
            image.alt = product.title;

            const title = document.createElement("h3");
            title.textContent = product.title;
            title.classList.add("all-products__title");

            const link = document.createElement("a");
            link.classList.add("all-products__link");
            link.href = "#";

            const price = document.createElement("p");
            price.textContent = "$" + product.price;
            price.classList.add("all-products__price");

            const button = document.createElement("button");
            button.type = "button";
            button.textContent = " Agregar al carrito";
            button.classList.add("all-products__button");

            const icon = document.createElement("i");
            icon.classList.add("fa-solid", "fa-cart-shopping");
            button.prepend(icon);

            button.addEventListener("click", function () {
                const item = {
                    id: "api-" + product.id,
                    name: product.title,
                    price: product.price
                };
                addToCart(item);
            });

            article.appendChild(image); //"Pega" la imagen en la tarjeta
            link.appendChild(title);
            article.appendChild(link);
            article.appendChild(price);
            article.appendChild(button);
            apiProducts.appendChild(article); //"pega" la tarjeta en el contenedor
        });
    } catch (error) {
        console.error("Error al obtener productos", error);
    }
}


if (cartList) { //Dibuja lo guardado al cargar la página.
    renderCart();
}

if (apiProducts) {
    loadApiProducts();
}


if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        messageSent.textContent = "";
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
            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form), //junta los campos del formulario
                    headers: {"Accept" : "application/json"} //le pide a Formspree que responda con datos en vez de redirigir
                });

                if(response.ok) {
                    messageSent.textContent = "¡Mensaje enviado con éxito!";
                    form.reset();

                    setTimeout(function () {
                        messageSent.textContent = "";
                    }, 3000);

                } else {
                    messageSent.textContent = "No se pudo enviar el mensaje. Intentá de nuevo.";
                }
            } catch (error) {
                messageSent.textContent = "Error de conexión. Intentá de nuevo.";
            }
        }
    });
}

buttons.forEach(button => { //Botón de "agregar al carrito"
    button.addEventListener("click", function (event) {
        const product = {
            id: event.currentTarget.dataset.id,
            name: event.currentTarget.dataset.name,
            price: Number(event.currentTarget.dataset.price)
        };
        addToCart(product);
    });
});

if (clearButton) {
    clearButton.addEventListener("click", function () { //Botón de "vaciar carrito"
        cart = [];
        saveCart();
        renderCart();
    });
}

if (cartOpen && cartPanel) {
    cartOpen.addEventListener("click", function (event) {
        event.preventDefault();
        cartPanel.classList.add("cart--open"); //Le agrega la clase cart--open al panel del carrito
    });
}

if (cartClose && cartPanel) {
    cartClose.addEventListener("click", function () {
        cartPanel.classList.remove("cart--open");
    });
}