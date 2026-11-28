# Tienda TBR

Proyecto desarrollado para el curso de Front-End: una tienda de libros online básica, con varias páginas y funcionalidades de compra.

## Páginas

- **Inicio:** hero de presentación, productos destacados, categorías para explorar y reseñas de clientes.
- **Productos:** catálogo de libros y una sección con productos obtenidos desde una API.
- **Contacto:** formulario con validación y envío mediante Formspree.

## Funcionalidades

- Carrito de compras con panel lateral: agregar, sumar o restar cantidades, ver el total, vaciarlo y cerrarlo.
- El carrito se guarda en `localStorage`, por lo que se mantiene al recargar o cerrar la página.
- Consumo de la Fake Store API con `fetch` para mostrar productos como tarjetas.
- Formulario de contacto con validación de campos, mensajes de error en pantalla y envío mediante Formspree con `fetch`.
- Mensaje de confirmación al agregar un producto al carrito.
- Texto `alt` en imágenes, navegación con teclado y SEO básico (metaetiquetas).

## Tecnologías

HTML, CSS y JavaScript (sin librerías ni frameworks). Íconos de Font Awesome y tipografías de Google Fonts.

## Cómo ejecutarlo

Clonar el repositorio y abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

## Uso de Formspree

### ¿Cómo configuré Formspree?

1. Creé el formulario HTML con la etiqueta `<form>` y los campos con `<label>`.
2. En Formspree, creé un formulario con **Add New → New Form**.
3. Copié la URL del **Form Endpoint**.
4. En la etiqueta `<form>`, agregué el atributo `action` con esa URL.
5. Sumé `method="post"`, que envía los datos sin mostrarlos en la URL.
6. Con JavaScript, envío los datos con `fetch` y muestro un mensaje de confirmación sin salir de la página.

### ¿Por qué es útil?

Formspree permite recibir por email los datos de un formulario HTML (nombre, correo y mensaje) sin crear ni configurar un servidor backend. Simplifica el desarrollo en proyectos simples o estáticos.
