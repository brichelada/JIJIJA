const contenedor =
document.getElementById("contenedor-servicios");

const buscador =
document.getElementById("buscador");

const reloj =
document.getElementById("reloj");

const fecha =
document.getElementById("fecha");

const modoBtn =
document.getElementById("modo-btn");

let servicios = [];

/* =========================
   CARGAR JSON
========================= */

fetch("servicios.json")

.then(response => response.json())

.then(data => {

    servicios = data;

    mostrarServicios(servicios);

})

.catch(error => {

    console.error("Error:", error);

});

/* =========================
   MOSTRAR SERVICIOS
========================= */

function mostrarServicios(lista){

    contenedor.innerHTML = "";

    if(lista.length === 0){

        contenedor.innerHTML = `
        <div class="sin-resultados">
            No se encontraron servicios
        </div>
        `;

        return;
    }

    lista.forEach(servicio => {

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `

            <!-- TU AGREGAS LA FOTO -->
            <img src="${servicio.imagen}"
            alt="${servicio.nombre}">

            <div class="contenido">

                <h2>${servicio.nombre}</h2>

                <p class="categoria">
                    ${servicio.categoria}
                </p>

                <p class="descripcion">
                    ${servicio.descripcion}
                </p>

                <p>
                <strong>Responsable:</strong>
                ${servicio.responsable}
                </p>

                <br>

                <button
                onclick="verDetalle('${servicio.nombre}')">

                Ver detalle

                </button>

            </div>
        `;

        contenedor.appendChild(tarjeta);

    });

}

/* =========================
   DETALLE
========================= */

function verDetalle(nombre){

    alert("Servicio seleccionado: " + nombre);

}

/* =========================
   BUSCADOR
========================= */

buscador.addEventListener("input", () => {

    const texto =
    buscador.value.toLowerCase();

    const filtrados =
    servicios.filter(servicio =>

        servicio.nombre
        .toLowerCase()
        .includes(texto)

        ||

        servicio.categoria
        .toLowerCase()
        .includes(texto)

    );

    mostrarServicios(filtrados);

});

/* =========================
   RELOJ
========================= */

function actualizarReloj(){

    const ahora = new Date();

    reloj.textContent =
    ahora.toLocaleTimeString();

    fecha.textContent =
    ahora.toLocaleDateString("es-CR",{

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    });

}

setInterval(actualizarReloj,1000);

actualizarReloj();

/* =========================
   MODO OSCURO
========================= */

modoBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        modoBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

    }else{

        modoBtn.innerHTML =
        `<i class="fa-solid fa-moon"></i>`;

    }

});