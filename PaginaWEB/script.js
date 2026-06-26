const apiURL = 'http://kapa-espresso-bar.local/wp-json/wp/v2/posts?orderby=title&order=asc&per_page=100&_embed';

const mapaCategorias = {
    3: 'lista-cafes',
    4: 'lista-cocteles',
    5: 'lista-desayunos',
    6: 'lista-refrescos',
    7: 'lista-espresso',
    8: 'lista-filtro'
};

async function obtenerBebidas() {
    try {
        const respuesta = await fetch(apiURL);
        const bebidas = await respuesta.json();
        
        bebidas.forEach(bebida => {
            // Buscamos la URL de la imagen en los datos embebidos
            const imagenURL = bebida._embedded && bebida._embedded['wp:featuredmedia'] 
                ? bebida._embedded['wp:featuredmedia'][0].source_url 
                : 'ruta/a/imagen-por-defecto.jpg'; // Pon aquí una imagen tuya por si no tiene foto

            const tarjeta = `
                <div class="producto">
                    <img src="${imagenURL}" alt="${bebida.title.rendered}" style="width:100%; border-radius: 8px;">
                    <h3>${bebida.title.rendered}</h3>
                    ${bebida.content.rendered}
                </div>
            `;
            
            // Lógica de filtrado que ya tenías
            bebida.categories.forEach(catID => {
                const idHTML = mapaCategorias[catID];
                const caja = document.getElementById(idHTML);
                if (caja) caja.innerHTML += tarjeta;
            });
        });
        
    } catch (error) {
        console.error('Error:', error);
    }
}

obtenerBebidas();