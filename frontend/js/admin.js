if (!localStorage.getItem("token")) {
    window.location.href = "404.html";
    // alert("No tienes permisos");
}



document.getElementById("logout").addEventListener("click", function() {
    // Remover el token de sessionStorage
    localStorage.removeItem("token");

    // Redirigir a la página de login
    window.location.href = "login.html";


});







document.addEventListener("DOMContentLoaded", function () {
    const busquedaInput = document.getElementById("busqueda");
    const vacantesList = document.getElementById("vacantes-list");








    // Agrega un evento clic al elemento de tabla para delegación de eventos
    vacantesList.addEventListener("click", function (event) {
        const target = event.target;

        // Verifica si el clic se realizó en un botón "Solicitudes"
        if (target.classList.contains("btn-solicitudes")) {
            const row = target.closest("tr");
            const idVacante = row.dataset.idvacante;
            solicitudes(idVacante);
        } else if (target.classList.contains("eliminar-vacante")) {
            eliminarVacante(target);
        }
    });

    // Agrega esta función para redirigir a la página de solicitudes
    function solicitudes(idVacante) {
        // Redirige a la página "solicitudes.html" con el ID de la vacante como parámetro en la URL
        window.location.href = "solicitudes.html?id=" + idVacante;
    }

    // Agrega esta función para eliminar una vacante
    function eliminarVacante(button) {
        const row = button.closest("tr");
        const idVacante = row.dataset.idvacante;

        // Mostrar una alerta de confirmación antes de eliminar
        const confirmarEliminar = confirm("¿Estás seguro que deseas eliminar esta vacante?");

        if (confirmarEliminar) {
            // Realizar una solicitud DELETE al servidor para eliminar la vacante
            fetch(`http://localhost:8081/admin/eliminar/${idVacante}`, {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("token"),
                    "Content-Type": "application/json"
                }
            })
                .then(response => {
                    if (response.status === 204) {
                        alert("Vacante eliminada exitosamente");
                        // Elimina físicamente la fila de la tabla HTML
                        row.remove();
                        // Después de eliminar la vacante, obtén la cantidad total de vacantes restantes
                        obtenerCantidadTotalDeVacantes();
                    } else {
                        alert("Error al eliminar la vacante");
                    }
                })
                .catch(error => {
                    console.error("Error:", error);
                    alert("Error al eliminar la vacante");
                });
        }
    }

    // ... Resto del código para cargar vacantes y gestionar la búsqueda.
});








function obtenerCantidadTotalDeVacantes() {
    // Realiza una solicitud al servidor para obtener la cantidad total de vacantes
    fetch('http://localhost:8081/admin/obtener') // Ajusta la URL según tu controlador
        .then(response => response.json())
        .then(data => {
            const totalPages = Math.ceil(data.length / 10); // Calcula la cantidad de páginas
            // Actualiza los números de página
            actualizarNumerosDePagina(totalPages, currentPage);
            cargarVacantes(currentPage); // Carga las vacantes de la página actual
        })
        .catch(error => console.error(error));
}




// Agrega esta variable global para llevar el control de la página actual
let currentPage = 0;

// Agrega una variable global para el número total de páginas
let totalPages = 0;

// Define la cantidad de botones de página que deseas mostrar
const buttonsToShow = 6;



// Función para cargar las vacantes desde el backend y mostrarlas en la tabla
function cargarVacantes(page) {
    fetch(`http://localhost:8081/admin/obtenerP?page=${page}&size=10`,{
        method: "GET",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json"
        }
    })
    // Ajusta la URL según tu controlador
        .then(response => response.json())
        .then(data => {
            const vacantesList = document.getElementById('vacantes-list');
            vacantesList.innerHTML = ''; // Limpia el contenido anterior

            data.content.forEach(vacante => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${vacante.titulo}</td>
                    <td>${vacante.categoria}</td>
                    <td>${vacante.empresa}</td>
                    <td>
                        <button class="btn btn-custom" onclick="redireccionarActualizar(this)">Actualizar</button>
                        <button class="btn btn-custom2 eliminar-vacante" onclick="eliminarVacante(this)">Eliminar</button>
                        <button class="btn btn-custom btn-solicitudes">Solicitudes</button>
                    </td>
                `;

                // Agrega el ID de la vacante como atributo personalizado a la fila
                row.dataset.idvacante = vacante.id_vacante;

                // Agrega un evento de clic al botón "Solicitudes" dentro de la fila
                const btnSolicitudes = row.querySelector('.btn-solicitudes');
                btnSolicitudes.addEventListener('click', function() {
                    const idVacante = row.dataset.idvacante;
                    solicitudes(idVacante);
                });

                vacantesList.appendChild(row);
            });

            // Actualiza los números de página y el número total de páginas
            totalPages = data.totalPages;
            actualizarNumerosDePagina();

            // Guarda la página actual en localStorage
            localStorage.setItem('currentPage', currentPage);
        })
        .catch(error => console.error(error));
}


function redireccionarActualizar(button) {
    // Obtén la fila de la tabla que contiene el botón
    const row = button.closest('tr');

    // Obtén el ID de la vacante de la fila
    const idVacante = row.dataset.idvacante; // Debes agregar este atributo en tu fila HTML

    // Redirige a actualizar.html con el ID de la vacante en la URL
    window.location.href = `actualizar.html?id_vacante=${idVacante}`;
}


// Función para actualizar los números de página y habilitar/deshabilitar botones
function actualizarNumerosDePagina() {
    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.innerHTML = ''; // Limpia los números de página anteriores

    // Calcula el rango de botones a mostrar
    const start = Math.max(0, currentPage - Math.floor(buttonsToShow / 2));
    const end = Math.min(totalPages - 1, start + buttonsToShow - 1);

    // Agrega botones de número de página
    for (let i = start; i <= end; i++) {
        const pageNumberButton = document.createElement('button');
        pageNumberButton.classList.add('btn', 'btn-primary', 'page-number');

        // Verifica si es la página actual y agrega la clase "current"
        if (i === currentPage) {
            pageNumberButton.classList.add('current');
        }

        pageNumberButton.textContent = i + 1; // El índice comienza en 0, así que sumamos 1
        pageNumberButton.addEventListener('click', () => {
            cargarVacantes(i);
            currentPage = i;
        });

        pageNumbers.appendChild(pageNumberButton);
    }

    // Habilita/deshabilita los botones "Siguiente" y "Anterior"
    const prevPageButton = document.getElementById('prevPage');
    const nextPageButton = document.getElementById('nextPage');

    prevPageButton.disabled = currentPage === 0; // Deshabilita "Anterior" en la primera página
    nextPageButton.disabled = currentPage === totalPages - 1; // Deshabilita "Siguiente" en la última página
}

// Funciones para manejar eventos de los botones de navegación de página
const prevPageButton = document.getElementById('prevPage');
const nextPageButton = document.getElementById('nextPage');

prevPageButton.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        cargarVacantes(currentPage);
    }
});

nextPageButton.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
        currentPage++;
        cargarVacantes(currentPage);
    }
});

// Recupera la página actual de localStorage al cargar la página
const storedPage = localStorage.getItem('currentPage');
if (storedPage) {
    currentPage = parseInt(storedPage, 10);
    cargarVacantes(currentPage);
} else {
    cargarVacantes(currentPage);
}










document.addEventListener("DOMContentLoaded", function () {
    const busquedaInput = document.getElementById("busqueda");
    const vacantesList = document.getElementById("vacantes-list");
    const prevPageButton = document.getElementById('prevPage');
    const nextPageButton = document.getElementById('nextPage');

    // Agrega una variable global para el número total de páginas
    let totalPages = 0;

 // Función para cargar todas las vacantes desde el backend y mostrarlas en la tabla
function cargarTodasLasVacantes(query = "") {
    if (query === "") {
        // Si el campo de búsqueda está vacío, muestra las vacantes de la página actual
        cargarVacantes(currentPage);
    } else {
        fetch(`http://localhost:8081/admin/obtener`,{
            method: 'GET',
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                "Content-Type": "application/json"
            }
        }) // Ajusta la URL según tu controlador
            .then(response => response.json())
            .then(data => {
                // Filtra las vacantes en función de la búsqueda
                const busqueda = query.trim().toLowerCase();
                const vacantesFiltradas = data.filter(vacante => {
                    return (
                        vacante.titulo.toLowerCase().includes(busqueda) ||
                        vacante.categoria.toLowerCase().includes(busqueda) ||
                        vacante.empresa.toLowerCase().includes(busqueda)
                    );
                });

                // Limpia el contenido anterior
                vacantesList.innerHTML = "";

                // Muestra las vacantes filtradas en la tabla
                vacantesFiltradas.forEach(vacante => {
                    const row = document.createElement("tr");
                    row.innerHTML = `
                        <td>${vacante.titulo}</td>
                        <td>${vacante.categoria}</td>
                        <td>${vacante.empresa}</td>
                        <td>
                            <button class="btn btn-custom" onclick="redireccionarActualizar(this)">Actualizar</button>
                            <button class="btn btn-custom2 eliminar-vacante" onclick="eliminarVacante(this)">Eliminar</button>
                            <button class="btn btn-custom btn-solicitudes">Solicitudes</button>
                        </td>
                    `;

                    // Agrega el ID de la vacante como atributo personalizado a la fila
                    row.dataset.idvacante = vacante.id_vacante;

                    vacantesList.appendChild(row);
                });

                // No es necesario calcular el número total de páginas en este caso
            })
            .catch(error => console.error(error));
    }
}

    // ...

    // Escucha el evento de entrada en el campo de búsqueda
    busquedaInput.addEventListener("input", function () {
        cargarTodasLasVacantes(busquedaInput.value); // Recarga vacantes con la búsqueda actual
    });

    // ...
});
