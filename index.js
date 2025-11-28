////////////////////////////variables globales////////////////////////////////////////////////////////////////////////////////

const spaceId = 'avoq84st3kal';
const accessToken = 'lvWw9RkXLZOnbu4QoJyu13ya0WmnUT5Mymx7OD0ZJ2U';


////////////////////////////funcion bievenida////////////////////////////////////////////////////////////////////////////////
async function bienvenida() {

    const contentType = 'bienvenida';
    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const assetId = data.items[0].fields.imagen.sys.id; // ID del asset imagen
            const asset = data.includes.Asset.find(a => a.sys.id === assetId); // Busco el asset

            const imageUrl = `https:${asset.fields.file.url}`; // URL completa
            const titulo = data.items[0].fields.titulo;
            const saludo = data.items[0].fields.saludo;

            const saludoHtml = document.querySelector(".saludo_bienvenida");
            const tituloHtml = document.querySelector(".titulo_bienvenida");
            const imagenHtml = document.querySelector(".imagen_bienvenida");

            saludoHtml.innerText = saludo;
            tituloHtml.innerText = titulo;
            imagenHtml.src = imageUrl;
        })
        .catch(error => console.error('Error:', error));
}

////////////////////////////funcion presentacion////////////////////////////////////////////////////////////////////////////////
async function presentacion() {

    const contentType = 'presentacion';
    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/master/entries?access_token=${accessToken}&content_type=${contentType}`;

    fetch(url)

        .then(response => response.json())
        .then(data => {

            const assetId = data.items[0].fields.imagen.sys.id; // ID del asset imagen
            const asset = data.includes.Asset.find(a => a.sys.id === assetId); // Busco el asset

            const imageUrl = `https:${asset.fields.file.url}`; // URL completa
            const titulo = data.items[0].fields.titulo;
            const historia = data.items[0].fields.historia;

            const tituloHtml = document.querySelector(".titulo_presentacion");
            const historiaHtml = document.querySelector(".parrafo_presentacion");
            const imagenHtml = document.querySelector(".imagen_presentacion");

            tituloHtml.innerText = titulo;
            historiaHtml.innerText = historia;
            imagenHtml.src = imageUrl;  
        })
        .catch(error => console.error('Error:', error));
}


//////////////////////////////////////funcion main///////////////////////////////////////////////////////////////////////////////
function main() {
    ////////////PUBLICAR EL ENCABEZADO EN INDEX///////////
    encabezado();

    //////////PUBLICAR LA BIENVENIDA EN INDEX/////////////
    bienvenida();

    /////////PUBLICAR LA PRESENTACION EN INDEX/////////
    presentacion();
    
    /////////PUBLICAR LA SECCION SERVICIOS EN INDEX/////////
    servicios();

    /////////PUBLICAR EL FORMULARIO DE CONTACTO EN INDEX/////
    contacto();

    /////////PUBLICAR EL PÍE DE PAGINA EN INDEX/////
    footer();
}

main(); 