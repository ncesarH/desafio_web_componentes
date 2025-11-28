////////////////////////////variables globales////////////////////////////////////////////////////////////////////////////////

const spaceId = 'avoq84st3kal';
const accessToken = 'lvWw9RkXLZOnbu4QoJyu13ya0WmnUT5Mymx7OD0ZJ2U';

///////////////////////////////////////////funcion portafolio////////////////////////////////////////////////////////////////////////
async function portafolio() {

    let contentType = 'portafolioTitulo';
    let url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    const portafolio = document.querySelector(".portafolio");
    portafolio.className = "portafolio_master"
    const nuevoTitulo = document.createElement('h2');
    nuevoTitulo.className = "titulo_portafolio"
    nuevoTitulo.innerHTML =

        `<span class="titulo_blanco_portafolio"></span>
        <span class="titulo_verde_portafolio"></span>`;

    const tituloBlanco = nuevoTitulo.querySelector(".titulo_blanco_portafolio");
    const tituloVerde = nuevoTitulo.querySelector(".titulo_verde_portafolio");

    const contenedorTarjeta = document.createElement('div');
    contenedorTarjeta.className = "contenedor_tarjeta_portafolio"


    const tarjeta = document.createElement('div');
    tarjeta.className = "tarjeta_portafolio"
    tarjeta.innerHTML =

        `<img src="" alt="" class="imagen_tarjeta_portafolio">
            <h3 class="titulo_tarjeta_portafolio"></h3>
            <p class="parrafo_tarjeta_portafolio"></p>`;

    const tituloHtml = tarjeta.querySelector(".titulo_tarjeta_portafolio");
    const descripcionHtml = tarjeta.querySelector(".parrafo_tarjeta_portafolio");
    const imagenHtml = tarjeta.querySelector(".imagen_tarjeta_portafolio");

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const titulo = data.items[0].fields.titulo;
            const palabras = titulo.split(' '); // Separa por espacio

            tituloBlanco.innerText = palabras[0];
            tituloVerde.innerText = palabras[1];
        })
        .catch(error => console.error('Error:', error));


    contentType = 'portafolio1';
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


    contentType = 'portafolio2';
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

    contentType = 'portafolio3';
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

    portafolio.appendChild(nuevoTitulo);
    portafolio.appendChild(contenedorTarjeta);

}


function main(){

//////////////////////////////////////publicar el encabezado en la pagina portafolio////////////////////////////////////////////
encabezado();

//////////////////////////////////////publicar la seccion portafolio en la pagina portafolio////////////////////////////////////
portafolio();

//////////////////////////////////////publicar el componente pie de pagina en la pagina portafolio////////////////////////////////// 
footer();
}

main();