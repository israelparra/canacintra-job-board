if (!localStorage.getItem("token")) {
    window.location.href = "404.html";
    // alert("No tienes permisos");
}

let idVacante; // Declara idVacante fuera del alcance de la función DOMContentLoaded

document.addEventListener("DOMContentLoaded", function () {



    // Obtener el parámetro "id_vacante" de la URL
    const urlParams = new URLSearchParams(window.location.search);
    idVacante = urlParams.get("id_vacante"); // Asigna el valor a idVacante

    // Comprobar si se proporcionó un ID de vacante válido
    if (idVacante) {
        // Realizar una solicitud GET al servidor para obtener los detalles de la vacante
        fetch(`http://localhost:8081/admin/obtenerPorIdDTO/${idVacante}`,{
            method: "GET",
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token"),
                "Content-Type": "application/json"
            }
        })
            .then(response => response.json())
            .then(data => {
                // Llenar los campos del formulario con los datos de la vacante
                document.getElementById("titulo").value = data.titulo;
                document.getElementById("empresa").value = data.empresa;
                document.getElementById("descripcion").value = data.descripcion;
                document.getElementById("ubicacion").value = data.ubicacion;
                document.getElementById("tipo").value = data.tipo;
                document.getElementById("experiencia").value = data.experiencia;
                document.getElementById("estudio").value = data.estudio;
                document.getElementById("categoria").value = data.categoria;
                document.getElementById("salario").value = data.salario;
                document.getElementById("correo").value = data.correo;
                document.getElementById("telefono").value = data.telefono;
                document.getElementById("espacio_trabajo").value = data.espacio_trabajo;
                document.getElementById("fecha_publicacion").value = data.fecha_publicacion;
                // ...


                // Mostrar la imagen en la vista previa si hay una URL de imagen proporcionada
                if (data.imagenBase64) {
                    const imagenPreview = document.getElementById("imagen-preview");
                    const imagenInput = document.querySelector('input[name="imagenn"]');

                    // Mostrar la vista previa de la imagen y asignar la URL base64
                    imagenPreview.src = "data:image/png;base64," + data.imagenBase64;
                    imagenPreview.style.display = "block";
                }

            })
            .catch(error => {
                console.error('Error:', error);
                // Maneja errores aquí
            });
    }
});






const vacanteData = {
    titulo: '',
    empresa: '',
    descripcion: '',
    ubicacion: '',
    tipo: '',
    experiencia: '',
    estudio: '',
    salario: 0,
    correo: '',
    telefono: '',
    categoria: '', // Inicialmente vacío
    espacio_trabajo: '',
    fecha_publicacion: ''
};



function guardarVacante() {
    // Obtén los valores actualizados del formulario
    vacanteData.titulo = document.getElementById("titulo").value;
    vacanteData.empresa = document.getElementById("empresa").value;
    vacanteData.descripcion = document.getElementById("descripcion").value;
    vacanteData.ubicacion = document.getElementById("ubicacion").value;
    vacanteData.tipo = document.getElementById("tipo").value;
    vacanteData.experiencia = document.getElementById("experiencia").value;
    vacanteData.estudio = document.getElementById("estudio").value;
    vacanteData.salario = parseFloat(document.getElementById("salario").value);
    vacanteData.correo = document.getElementById("correo").value;
    vacanteData.telefono = document.getElementById("telefono").value;
    vacanteData.espacio_trabajo = document.getElementById("espacio_trabajo").value;
    vacanteData.fecha_publicacion = document.getElementById("fecha_publicacion").value;

    const categoriaSelect = document.getElementById("categoria");
    const categoriaValue = categoriaSelect.value;

    if (categoriaValue !== "crear_categoria") {
        // Actualiza la categoría solo si no es "crear_categoria"
        vacanteData.categoria = categoriaValue;
    }

    // Realiza una solicitud PUT al servidor para actualizar la vacante
    fetch(`http://localhost:8081/admin/actualizar/${idVacante}`, {
        method: 'POST', // Puedes usar POST o PUT según tu API
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(vacanteData)
    })
        .then(response => {
            if (response.status === 200) {
                alert('Vacante actualizada exitosamente');
                // Redirige o realiza otras acciones después de guardar la vacante
            } else {
                alert('Error al actualizar la vacante');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error al actualizar la vacante');
        });
}













document.addEventListener("DOMContentLoaded", function () {
    console.log("ADDEVENTLISTENER FORMULARIO");

    // Llama automáticamente a la función obtenerCategorias al cargar la página
    obtenerCategorias();


    // Obtiene referencias a los elementos HTML
    const categoriaSelect = document.getElementById("categoria");
    const nuevaCategoriaInput = document.getElementById("nuevaCategoria");

    // Agrega un evento de cambio al elemento <select>
    categoriaSelect.addEventListener("change", function () {
        if (categoriaSelect.value === "crear_categoria") {
            nuevaCategoriaInput.style.display = "block"; // Muestra el campo de entrada de texto
        } else {
            nuevaCategoriaInput.style.display = "none"; // Oculta el campo de entrada de texto
        }

        // Actualiza la propiedad categoria en vacanteData con la categoría seleccionada o el valor del campo de entrada
        vacanteData.categoria = categoriaSelect.value === "crear_categoria" ? nuevaCategoriaInput.value : categoriaSelect.value;

        // Imprime el valor de la categoría en la consola
        console.log("Valor de categoría: ", vacanteData.categoria);
    });

    // Agrega un evento de cambio al campo de entrada de texto
    nuevaCategoriaInput.addEventListener("input", function () {
        // Actualiza el valor de nuevaCategoria en vacanteData cuando cambia el contenido del campo
        vacanteData.categoria = nuevaCategoriaInput.value;

        // Imprime el valor de nuevaCategoria en la consola
        console.log("Valor de nuevaCategoria: ", vacanteData.categoria);
    });
});







// Realiza la llamada al endpoint
function obtenerCategorias() {
    const selectCategoria = document.getElementById("categoria"); // Obtén una referencia al elemento <select>

    fetch('http://localhost:8081/admin/obtenerCategorias')
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al obtener las categorías.");
            }
            return response.json();
        })
        .then(categorias => {
            // Llena dinámicamente el <select> con las categorías obtenidas
            categorias.forEach(categoria => {
                const option = document.createElement("option");
                option.value = categoria;
                option.text = categoria;
                selectCategoria.appendChild(option);
            });

            // Muestra los datos obtenidos en la consola
            console.log("Categorías obtenidas:", categorias);
        })
        .catch(error => {
            console.error(error);
            // Puedes manejar el error aquí, por ejemplo, mostrar un mensaje de error en caso de que falle la llamada.
        });
}


function actualizarVacante() {
    var formulario = document.getElementById("mi-formulario");
    var formData = new FormData(formulario);

    // Obtener el valor de categoría, dependiendo de la selección
    const categoriaSelect = document.getElementById("categoria");
    const nuevaCategoriaInput = document.getElementById("nuevaCategoria");
    const categoriaValue = categoriaSelect.value === "crear_categoria" ? nuevaCategoriaInput.value : categoriaSelect.value;

    // Establecer el valor en el formData
    formData.set("categoria", categoriaValue);

    // Obtener la imagen actual antes de enviar el formulario
    const imagenPreview = document.getElementById("imagen-preview");
    if (imagenPreview.src && imagenPreview.src !== "") {
        const imagenBase64 = imagenPreview.src.split(",")[1];
        const imagenBytes = Uint8Array.from(atob(imagenBase64), c => c.charCodeAt(0));
        formData.set("imagenBytes", new Blob([imagenBytes]));
    }

    fetch(`http://localhost:8081/admin/actualizar/${idVacante}`, {
        method: "POST",
        body: formData,
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            // "Content-Type": "application/json" No es necesario establecer "Content-Type" cuando se usa FormData
        }
        
    })
        .then(response => {
            if (response.status === 200) {
                alert('Vacante actualizada exitosamente');
                // Llama a la función para mostrar la tarjeta
                // Redirige o realiza otras acciones después de actualizar la vacante
            } else {
                alert('Error al actualizar la vacante');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error al actualizar la vacante');
        });
}