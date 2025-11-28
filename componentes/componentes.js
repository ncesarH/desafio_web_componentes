///////////////////////////////COMPONENTE ENCABEZADO////////////////////////////////////////////////////////////////

function encabezado() {

    const encabezado = document.querySelector(".contenedor_encabezado");
    encabezado.innerHTML =
        `
     <header class="encabezado">
        <div class="contenedor_logo">
            <img src="./imagenes/logo.png" alt="" class="imagen_logo_encabezado">
        </div>
        <button class="boton_menu_encabezado">
            <img src="./imagenes/boton_hamburguesa.png" alt="" class="imagen_menu_encabezado">
        </button>
        <div class="contenedor_menu_encabezado">
            <a href="./portafolio.html" class="link_menu_encabezado">Portafolio</a>
            <a href="./servicios.html" class="link_menu_encabezado">Servicios</a>
            <a href="./contacto.html" class="link_menu_encabezado">Contacto</a>
        </div>
    </header>
    <div class="ventana_encabezado">
        <button class="boton_cerrar_ventana_encabezado">X</button>
        <div class="contenedor_links_encabezado_ventana">
            <a href="./portafolio.html" class="link_ventana">Portafolio</a>
            <a href="./servicios.html" class="link_ventana">Servicios</a>
            <a href="./contacto.html" class="link_ventana">Contacto</a>
        </div>
    </div>`;

    const botonAbrirVentana = encabezado.querySelector(".boton_menu_encabezado");
    const botonCerrarVentana = encabezado.querySelector(".boton_cerrar_ventana_encabezado");
    const ventana = document.querySelector(".ventana_encabezado");


    botonAbrirVentana.addEventListener("click", function () {
        ventana.style.display = "inherit";
    });

    botonCerrarVentana.addEventListener("click", function () {
        ventana.style.display = "";
    });
}

///////////////////////////////////////////COMPONENTE SERVICIOS////////////////////////////////////////////////////////////////////////
async function servicios() {

    let contentType = 'serviciosTitulo';
    let url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    const servicios = document.querySelector(".servicios");
    servicios.className = "servicios_master"
    const nuevoTitulo = document.createElement('h2');
    nuevoTitulo.className = "titulo_servicios"
    nuevoTitulo.innerHTML =

        `<span class="titulo_blanco_servicios"></span>
        <span class="titulo_verde_servicios"></span>`;

    const tituloBlanco = nuevoTitulo.querySelector(".titulo_blanco_servicios");
    const tituloVerde = nuevoTitulo.querySelector(".titulo_verde_servicios");

    const contenedorTarjeta = document.createElement('div');
    contenedorTarjeta.className = "contenedor_tarjeta_servicios"


    const tarjeta = document.createElement('div');
    tarjeta.className = "tarjeta_servicios"
    tarjeta.innerHTML =

        `<img src="" alt="" class="imagen_tarjeta_servicios">
            <h3 class="titulo_tarjeta_servicios"></h3>
            <p class="parrafo_tarjeta_servicios"></p>`;

    const tituloHtml = tarjeta.querySelector(".titulo_tarjeta_servicios");
    const descripcionHtml = tarjeta.querySelector(".parrafo_tarjeta_servicios");
    const imagenHtml = tarjeta.querySelector(".imagen_tarjeta_servicios");

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const titulo = data.items[0].fields.titulo;
            const palabras = titulo.split(' '); // Separa por espacio

            tituloBlanco.innerText = palabras[0];
            tituloVerde.innerText = palabras[1];
        })
        .catch(error => console.error('Error:', error));


    contentType = 'servicios1';
    url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const assetId = data.items[0].fields.imagen.sys.id; // ID del asset imagen
            const asset = data.includes.Asset.find(a => a.sys.id === assetId); // Busco el asset

            const imageUrl = `https:${asset.fields.file.url}`; // URL completa
            const descripcion = data.items[0].fields.descripcion;
            const titulo = data.items[0].fields.titulo;

            imagenHtml.src = imageUrl;
            tituloHtml.innerText = titulo;
            descripcionHtml.innerText = descripcion;

            const tarjetaClonada = tarjeta.cloneNode(true);
            contenedorTarjeta.appendChild(tarjetaClonada);

        })
        .catch(error => console.error('Error:', error));


    contentType = 'servicios2';
    url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const assetId = data.items[0].fields.imagen.sys.id; // ID del asset imagen
            const asset = data.includes.Asset.find(a => a.sys.id === assetId); // Busco el asset

            const imageUrl = `https:${asset.fields.file.url}`; // URL completa
            const descripcion = data.items[0].fields.descripcion;
            const titulo = data.items[0].fields.titulo;

            imagenHtml.src = imageUrl;
            tituloHtml.innerText = titulo;
            descripcionHtml.innerText = descripcion;

            const tarjetaClonada = tarjeta.cloneNode(true);
            contenedorTarjeta.appendChild(tarjetaClonada);
        })
        .catch(error => console.error('Error:', error));

    contentType = 'servicios3';
    url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const assetId = data.items[0].fields.imagen.sys.id; // ID del asset imagen
            const asset = data.includes.Asset.find(a => a.sys.id === assetId); // Busco el asset

            const imageUrl = `https:${asset.fields.file.url}`; // URL completa
            const descripcion = data.items[0].fields.descripcion;
            const titulo = data.items[0].fields.titulo;

            imagenHtml.src = imageUrl;
            tituloHtml.innerText = titulo;
            descripcionHtml.innerText = descripcion;

            const tarjetaClonada = tarjeta.cloneNode(true);
            contenedorTarjeta.appendChild(tarjetaClonada);


        })
        .catch(error => console.error('Error:', error));

    servicios.appendChild(nuevoTitulo);
    servicios.appendChild(contenedorTarjeta);

}

///////////////////////////////////////////COMPONENTE CONTACTO////////////////////////////////////////////////////////////////////////

function contacto() {

    const contacto = document.querySelector(".contacto");

    contacto.innerHTML =
        `<div class="contenedor_titulo_formulario_contacto">
            <h2 class="titulo_contacto">Escríbeme</h2>
            <form class="formulario_contacto">
                <label for="nombre" class="etiqueta_nombre_contacto">
                    <p class="etiqueta_formulario_contacto">Nombre</p>
                    <input type="text" class="entrada_nombre_contacto" id="nombre" placeholder="Tu nombre">
                </label>
                <label for="email" class="etiqueta_email_contacto">
                    <p class="etiqueta_formulario_contacto">Email</p>
                    <input type="email" class="entrada_correo_contacto" id="email" placeholder="Tu @mail.com">
                </label>
                <label for="mensaje" class="etiqueta_mensaje_contacto">
                    <p class="etiqueta_formulario_contacto">Mensaje</p>
                    <textarea class="entrada_mensaje_contacto" name="" id="mensaje"></textarea>
                </label>
                <div class="contenedor_boton_formulario_contacto">
                    <button class="boton_formulario_contacto">Enviar<img src="./imagenes/Imagen_para_boton.png" alt=""
                            class="imagen_boton_formulario_contacto"></button>
                </div>
            </form>
        </div>`;

    const formulario = contacto.querySelector('.formulario_contacto');
    formulario.addEventListener('submit', function (event) {

        event.preventDefault(); // Evita que se recargue la página

        const nombre = formulario.nombre.value;
        const email = formulario.email.value;
        const mensaje = formulario.mensaje.value;

        const formData = {
            to: email,
            message: mensaje
        };

        fetch("https://apx.school/api/utils/email-to-student", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData) // Aquí es donde se envían los datos
        })

            .then(response => {

                if (response.ok) {
                    console.log("Mensaje enviado correctamente.");
                } else {
                    console.error("Error al enviar el mensaje.");
                }

            })

            .catch(error => {
                console.error("Error en la solicitud:", error);
            });
    });

}

///////////////////////////////////////////COMPONENTE PIE DE PAGINA////////////////////////////////////////////////////////////////////////

function footer(){
const footer = document.querySelector(".footer");
footer.className = "footer_master"
footer.innerHTML =
        `<img src="./imagenes/logo.png" alt="" class="imagen_footer">
        <div class="contenedor_links_footer">
            <a href="./index.html" class="link_footer"> <img src="./imagenes/imagen_home_footer.png" alt="" class="imagen_link_footer">Home </a>    
            <a href="./servicios.html" class="link_footer"><img src="./imagenes/imagen_servicios_footer.png" alt="" class="imagen_link_footer">Servicios</a>
            <a href="" class="link_footer"><img src="./imagenes/imagen_contacto_footer.png" alt="" class="imagen_link_footer">Contacto</a>
        </div>
        <div class="contenedor_redessociales_footer">
            <a href="" class="link_redes_footer"><img src="./imagenes/logo_linkedin.png" alt="" class="imagen_redes_footer"></a>
            <a href="" class="link_redes_footer"><img src="./imagenes/logo_github.png" alt="" class="imagen_redes_footer"></a>
            <a href="" class="link_redes_footer"><img src="./imagenes/logo_twiter.png" alt="" class="imagen_redes_footer"></a>
        </div>
        <p class="info_footer">©2022 - <a href="https://apx.school" class="link_info_footer">https://apx.school</a></p>`;

}