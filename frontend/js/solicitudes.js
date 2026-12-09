if (!localStorage.getItem("token")) {
    window.location.href = "404.html";
}


// Agrega esta variable global para llevar el control de la página actual
let currentPage = 0;

// Agrega una variable global para el número total de páginas
let totalPages = 0;

// Define la cantidad de botones de página que deseas mostrar
const buttonsToShow = 6;

// Obtiene el ID de la vacante de la URL
const urlParams = new URLSearchParams(window.location.search);
const idVacante = urlParams.get("id");

function cargarTodasLasSolicitudes(page) {
    fetch(`http://localhost:8081/admin/solicitudes/${idVacante}?page=${page}&size=10`,{
        method: "GET",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            const tablaSolicitudes = document.getElementById("tabla-solicitudes");
            tablaSolicitudes.innerHTML = '';
            data.content.forEach(solicitud => {
                const nuevaFila = document.createElement("tr");
                nuevaFila.setAttribute("data-solicitud-id", solicitud.id_solicitud);
                nuevaFila.innerHTML = `
                    <td>${solicitud.nombre}</td>
                    <td>${solicitud.edad}</td>
                    <td>${solicitud.telefono}</td>
                    <td>${solicitud.sexo}</td>
                    <td>${solicitud.correo}</td>
                    <td>${solicitud.nivelEstudios}</td>
                    <td>${solicitud.facebook}</td>
                    <td>${solicitud.linkedin}</td>
                    <td>
                        <button class="btn btn-custom2" onclick="eliminarSolicitud(this)">Eliminar</button>
                    </td>
                `;
                tablaSolicitudes.appendChild(nuevaFila);
            });

            totalPages = data.totalPages;
            actualizarNumerosDePagina();
            localStorage.setItem('currentPage', currentPage);
        })
        .catch(error => console.error(error));
}

function eliminarSolicitud(button) {
    const row = button.closest('tr');
    const idSolicitud = row.getAttribute("data-solicitud-id");
    const confirmarEliminar = confirm('¿Estás seguro que deseas eliminar esta solicitud?');

    if (confirmarEliminar) {
        fetch(`http://localhost:8081/solicitud/eliminar/${idSolicitud}`, {
            method: 'DELETE',
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                "Content-Type": "application/json"
            }
        })
        .then(response => {
            if (response.status === 204) {
                alert('Solicitud eliminada exitosamente');
                row.remove();
            } else {
                alert('Error al eliminar la solicitud');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error al eliminar la solicitud');
        });
    }
}

function actualizarNumerosDePagina() {
    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.innerHTML = '';

    const start = Math.max(0, currentPage - Math.floor(buttonsToShow / 2));
    const end = Math.min(totalPages - 1, start + buttonsToShow - 1);

    for (let i = start; i <= end; i++) {
        const pageNumberButton = document.createElement('button');
        pageNumberButton.classList.add('btn', 'btn-primary', 'page-number');

        if (i === currentPage) {
            pageNumberButton.classList.add('current');
        }

        pageNumberButton.textContent = i + 1;
        pageNumberButton.addEventListener('click', () => {
            cargarTodasLasSolicitudes(i);
            currentPage = i;
        });

        pageNumbers.appendChild(pageNumberButton);
    }

    const prevPageButton = document.getElementById('prevPage');
    const nextPageButton = document.getElementById('nextPage');

    prevPageButton.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            cargarTodasLasSolicitudes(currentPage);
        }
    });

    nextPageButton.addEventListener('click', () => {
        if (currentPage < totalPages - 1) {
            currentPage++;
            cargarTodasLasSolicitudes(currentPage);
        }
    });

    prevPageButton.disabled = currentPage === 0;
    nextPageButton.disabled = currentPage === totalPages - 1;
}

document.addEventListener("DOMContentLoaded", function () {
    const busquedaInput = document.getElementById("busqueda");
    const vacantesList = document.getElementById("tabla-solicitudes");

    function cargarSolicitudesDeVacanteSeleccionada() {
        fetch(`http://localhost:8081/admin/solicitudes/${idVacante}?page=0&size=10`,{
            method: "GET",
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                "Content-Type": "application/json"
            }
        })
            .then(response => response.json())
            .then(data => {
                vacantesList.innerHTML = '';

                data.content.forEach(solicitud => {
                    const nuevaFila = document.createElement("tr");
                    nuevaFila.setAttribute("data-solicitud-id", solicitud.id_solicitud);
                    nuevaFila.innerHTML = `
                        <td>${solicitud.nombre}</td>
                        <td>${solicitud.edad}</td>
                        <td>${solicitud.telefono}</td>
                        <td>${solicitud.sexo}</td>
                        <td>${solicitud.correo}</td>
                        <td>${solicitud.nivelEstudios}</td>
                        <td>${solicitud.facebook}</td>
                        <td>${solicitud.linkedin}</td>
                        <td>
                            <button class="btn btn-custom2" onclick="eliminarSolicitud(this)">Eliminar</button>
                        </td>
                    `;
                    vacantesList.appendChild(nuevaFila);
                });
            })
            .catch(error => console.error(error));
    }

    cargarSolicitudesDeVacanteSeleccionada();


    const storedPage = localStorage.getItem('currentPage');

    if (storedPage) {
        currentPage = parseInt(storedPage, 10);
        cargarTodasLasSolicitudes(currentPage);
    } else {
        cargarTodasLasSolicitudes(currentPage);
    }

});
