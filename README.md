# Tienda TBR

Proyecto desarrollado para el curso de Front-End: una tienda de libros online básica, con varias páginas y funcionalidades de compra.

## Páginas

- **Inicio:** hero de presentación, productos destacados, categorías para explorar y reseñas de clientes.
- **Productos:** catálogo de libros y una sección con productos obtenidos desde una API.
- **Contacto:** formulario con validación de campos.

## Funcionalidades

- Carrito de compras con panel lateral: agregar, sumar o restar cantidades, ver el total y vaciarlo.
- El carrito se guarda en `localStorage`, por lo que se mantiene al recargar o cerrar la página.
- Consumo de la Fake Store API con `fetch` para mostrar productos como tarjetas.
- Validación del formulario de contacto con mensajes de error en pantalla.
- Mensaje de confirmación al agregar un producto al carrito.
- Buenas prácticas de accesibilidad (texto `alt` en imágenes, navegación con teclado) y SEO básico (metaetiquetas).

## Tecnologías

HTML, CSS y JavaScript (sin librerías ni frameworks).

## Cómo ejecutarlo

Clonar el repositorio y abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

___________________________________________________

Sobre el uso de Formspree:

¿Cómo configuré Formspree?
Luego de haber creado el código HTML para el formulario con la etiqueta <form> y de agregar los campos de contacto usando <label>, creé en la página web de Formspree un formulario mediante la opción Add New --> New Form. Luego copié la URL del Form Endpoint y volví a mi código. Dentro de la etiqueta de apertura <form>, agregué el atributo action y pegué allí la URL de Formspree. Junto a este, agregué method="post" que permite enviar el formulario de forma invisible para el usuario, sin que los datos del formulario aparezcan en la URL.

¿Por qué es útil?
Formspree es útil porque permite recibir los datos de un formulario HTML (como nombre, correo y mensaje) directamente por email, sin necesidad de crear ni configurar un servidor backend que procese y envíe esa información. Esto simplifica mucho el desarrollo, especialmente en proyectos simples o estáticos donde no se cuenta con un back-end propio.
