async function cargarCategorias() {

    try {

        const response =
            await fetch(`${API_URL}/categorias`);

        const resultado =
            await response.json();

        const contenedor =
            document.getElementById('contenedor-categorias');

        contenedor.innerHTML = '';

        resultado.data.forEach(categoria => {

            contenedor.innerHTML += `
                <div class="col s3">
                    <div class="card-panel pink lighten-5">
                        <i class="material-icons">spa</i>
                    </div>
                    ${categoria.nombre}
                </div>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

async function cargarNegocios() {

    try {

        const response =
            await fetch(`${API_URL}/negocios`);

        const resultado =
            await response.json();

        const contenedor =
            document.getElementById('contenedor-negocios');

        contenedor.innerHTML = '';

        resultado.data.forEach(negocio => {

            contenedor.innerHTML += `
                <div class="business-card">

                    <div class="business-info">

                        <div class="business-top">

                            <div>

                                <div class="business-category">
                                    Negocio
                                </div>

                                <h6 class="business-name">
                                    ${negocio.nombre}
                                </h6>

                            </div>

                        </div>

                        <p class="business-location">
                            <i class="material-icons">place</i>
                            ${negocio.direccion || ''}
                        </p>

                        <p class="business-description">
                            ${negocio.descripcion || ''}
                        </p>

                        <div class="business-actions">
                            <a href="#" class="view-link">
                                Ver perfil
                            </a>
                        </div>

                    </div>

                </div>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

cargarCategorias();
cargarNegocios();

