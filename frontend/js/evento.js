let evento; // Declara la variable evento en un ámbito más amplio

if (!localStorage.getItem("token")) {
    window.location.href = "404.html";
    // alert("No tienes permisos");
}


// Verifica que el elemento exista antes de agregar el event listener
if (document.getElementById("logout")) {
    document.getElementById("logout").addEventListener("click", function() {
        // Remover el token de sessionStorage
        localStorage.removeItem("token");

        // Redirigir a la página de login
        window.location.href = "login.html";
    });
}





function agregarEvento() {
    const formData = new FormData(document.getElementById('nuevo-evento-form'));

    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion').value;
    const imagen = document.getElementById('imagen').value;

    if (titulo.trim() === '' || descripcion.trim() === '' || imagen.trim() === '') {
        alert('Por favor, completa todos los campos del formulario.');
    } else {
        fetch('http://localhost:8081/evento/upload', {
            method: 'POST',
            body: formData,
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                // "Content-Type": "application/json" No es necesario establecer "Content-Type" cuando se usa FormData
            }
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            // Puedes realizar acciones adicionales después de subir la imagen
            cargarEventos();

            // Restablece el formulario después de agregar el evento
            document.getElementById('nuevo-evento-form').reset();
        })
        .catch(error => console.error('Error:', error));
    }
}


function cargarEventos() {
    fetch('http://localhost:8081/evento/obtenerEventos',)
        .then(response => response.json())
        .then(data => {
            // Mostrar los eventos existentes en el contenedor
            mostrarEventos(data, 'eventos-existentes');
        })
        .catch(error => console.error('Error:', error));
}

function mostrarEventos(eventos, contenedorId) {
    const eventosContainer = document.getElementById(contenedorId);

    eventosContainer.innerHTML = ''; // Limpiar el contenedor antes de agregar los eventos

    eventos.forEach(evento => {
        const eventoDiv = document.createElement('div');
        eventoDiv.classList.add('event');

        eventoDiv.innerHTML = `
            <img src="data:image/png;base64,${evento.imagen}" alt="${evento.titulo}">
            <div class="event-details">
                <h3>${evento.titulo}</h3>
                <p>${evento.descripcion}</p>
                <button onclick="editarEvento(${evento.id})" class="btn-2">Editar</button>
                <button onclick="eliminarEvento(${evento.id})" class="btn-delete">Eliminar</button>
            </div>
        `;

        eventosContainer.appendChild(eventoDiv);
    });
}



// Agrega la función para abrir el formulario de edición con los datos del evento
function editarEvento(id) {
    // Obtén el evento con el ID dado
    fetch(`http://localhost:8081/evento/obtenerEvento/${id}`,{
        method: "GET",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            evento = data; // Asigna el valor de data a la variable evento

            // Muestra la imagen actual en el formulario de edición
            document.getElementById('imagen-editar-preview').src = `data:image/png;base64,${evento.imagen}`;

            // Completa el formulario de edición con los datos del evento
            document.getElementById('evento-id').value = evento.id;
            document.getElementById('evento-actualizado-titulo').value = evento.titulo;
            document.getElementById('evento-actualizado-descripcion').value = evento.descripcion;

            // Muestra el formulario de edición y oculta el formulario de agregar
            document.getElementById('formulario-edicion').style.display = 'block';
            document.getElementById('nuevo-evento-form').style.display = 'none';

            // Agrega 100px de margen superior a las tarjetas de eventos existentes si no está presente
            const eventosContainer = document.getElementById('eventos-existentes');
            if (!eventosContainer.style.marginTop) {
                eventosContainer.style.marginTop = '100px';
            }

        })
        .catch(error => console.error('Error:', error));
}



// Agrega la función para cancelar la edición y volver al formulario de agregar
function cancelarEdicion() {
    // Limpia los campos del formulario de edición
    document.getElementById('evento-id').value = '';
    document.getElementById('titulo').value = '';
    document.getElementById('descripcion').value = '';

    // Oculta el formulario de edición y muestra el formulario de agregar
    document.getElementById('formulario-edicion').style.display = 'none';
    document.getElementById('nuevo-evento-form').style.display = 'block';

        // Elimina el margen superior en las tarjetas de eventos existentes
        const eventosContainer = document.getElementById('eventos-existentes');
        eventosContainer.style.marginTop = '';
}











function guardarEdicion() {
    const formData = new FormData(document.getElementById('editar-evento-form'));

    // Obtén el ID del evento actual desde el campo oculto
    const eventId = formData.get('id');

    // Mostrar la imagen actuactal en el formulario de edición
    document.getElementById('imagen-editar-preview').src = `data:image/png;base64,${evento.imagen}`;

        // Obtén el archivo de imagen
        const imagenInput = document.getElementById('imagen-editar');
        const imagenFile = imagenInput.files[0];

    // Asegúrate de que haya un archivo antes de agregarlo al FormData
    if (imagenFile) {
        formData.append('file', imagenFile);
    }

    // Crear el objeto eventoActualizado
    const eventoActualizado = {
        titulo: formData.get('eventoActualizado.titulo'),
        descripcion: formData.get('eventoActualizado.descripcion'),
    };

    // Convertir el objeto a cadena JSON y agregarlo al FormData
    formData.append('eventoActualizado', new Blob([JSON.stringify(eventoActualizado)], { type: 'application/json' }));

    fetch(`http://localhost:8081/evento/actualizarEvento/${eventId}`, {
        method: 'POST',
        body: formData,
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            // "Content-Type": "application/json"
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        // Puedes realizar acciones adicionales después de guardar la edición

        // Recargar la lista de eventos
        cargarEventos();

        // Oculta el formulario de edición y muestra el formulario de agregar
        document.getElementById('formulario-edicion').style.display = 'none';
        document.getElementById('nuevo-evento-form').style.display = 'block';

        // Elimina el margen superior en las tarjetas de eventos existentes
        const eventosContainer = document.getElementById('eventos-existentes');
        eventosContainer.style.marginTop = '';
    })
    .catch(error => console.error('Error:', error));
}



function eliminarEvento(id) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar este evento?");
    if (confirmacion) {
        fetch(`http://localhost:8081/evento/eliminarEvento/${id}`, {
            method: 'DELETE',
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                "Content-Type": "application/json"
            }
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            cargarEventos(); // Vuelve a cargar los eventos después de eliminar
        })
        .catch(error => console.error('Error:', error));
    }
}