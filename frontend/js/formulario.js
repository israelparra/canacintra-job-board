
if (!localStorage.getItem("token")) {
    window.location.href = "404.html";
}




let idVacante; // Declara idVacante fuera del alcance de la función DOMContentLoaded

document.addEventListener("DOMContentLoaded", function () {
    // Obtener el parámetro "id_vacante" de la URL
    const urlParams = new URLSearchParams(window.location.search);
    idVacante = urlParams.get("id_vacante"); // Asigna el valor a idVacante

    // Comprobar si se proporcionó un ID de vacante válido
    if (idVacante) {
        // Realizar una solicitud GET al servidor para obtener los detalles de la vacante
        fetch(`http://localhost:8081/admin/obtenerPorId/${idVacante}`)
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


const camposAValidar = ['titulo', 'empresa','descripcion','categoria','fecha_publicacion']; // Agrega los campos que deseas validar

 function validarCampos() {
     const errores = {};

     for (const campo of camposAValidar) {
         const valor = document.getElementById(campo).value.trim();

        if (!valor) {
            errores[campo] = `El campo ${campo.replace(/_/g, ' ')} no puede estar vacío`;
        }
    }

     return errores;
 }

function guardarVacante() {

     const errores = validarCampos();

     if (Object.keys(errores).length > 0) {
         // Mostrar mensajes de error
         for (const campo in errores) {
             alert(errores[campo]);
         }
         return;
     }


    var formulario = document.getElementById("mi-formulario");
    var formData = new FormData(formulario);

    

    // Obtener el valor de categoría, dependiendo de la selección
    const categoriaSelect = document.getElementById("categoria");
    const nuevaCategoriaInput = document.getElementById("nuevaCategoria");
    const categoriaValue = categoriaSelect.value === "crear_categoria" ? nuevaCategoriaInput.value : categoriaSelect.value;

    // Establecer el valor en el formData
    formData.set("categoria", categoriaValue);

    fetch('http://localhost:8081/admin/crear', {
        method: 'POST',
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            // No es necesario establecer "Content-Type" cuando se usa FormData
        },
        body: formData
    })
    .then(response => {
        if (response.status === 201) {
            alert('Vacante creada exitosamente');
            formulario.reset();
            // Llama a la función para mostrar la tarjeta
            // Redirige o realiza otras acciones después de guardar la vacante
        } else {
            alert('Error al crear la vacante');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error al crear la vacante');
    });
}








document.addEventListener("DOMContentLoaded", function () {
    console.log("ADDEVENTLISTENER FORMULARIO");

    // Llama automáticamente a la función obtenerCategorias al cargar la página
    obtenerCategorias();

    // Obtiene referencias a los elementos HTML
    const categoriaSelect = document.getElementById("categoria");
    const nuevaCategoriaInput = document.getElementById("nuevaCategoria");

    // Agregar un event listener al select de categoría
    categoriaSelect.addEventListener("change", function () {
        if (categoriaSelect.value === "crear_categoria") {
            nuevaCategoriaInput.style.display = "block"; // Mostrar el campo de entrada de texto
        } else {
            nuevaCategoriaInput.style.display = "none"; // Ocultar el campo de entrada de texto
        }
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