const permissions = ["read:index", "read:bolsa", "read:contacto", "read:login", "read:admin"];
const menuMapping = {
    "Inicio": "index",
    "Bolsa de trabajo": "bolsa",
    "Contacto": "contacto",
    "Admin": "admin"
};

// Verificar si el usuario está logueado (tiene un token)
const isUserLoggedIn = localStorage.getItem("token") !== null;
console.log("Is user logged in:", isUserLoggedIn);

Object.keys(menuMapping).forEach(function(item) {
    // Asegurarse de que la comparación sea insensible a mayúsculas y minúsculas
    if (item.toLowerCase() === "admin" && !isUserLoggedIn) {
        console.log("Skipping Admin");
        return;
    }

    if (permissions.includes("read:" + menuMapping[item].toLowerCase())) {
        document.querySelector("ul").insertAdjacentHTML('beforeend', '<li class="item"><a class="nav-link" href="' + menuMapping[item] + '.html">' + item + '</a></li>');
    }
});



// Obtén el valor del parámetro "id_vacante" de la URL
const urlParams = new URLSearchParams(window.location.search);
const selectedVacancyId = urlParams.get("id_vacante");

// Verifica si se obtuvo un ID de vacante
if (selectedVacancyId) {
    // Haz lo que necesites con el ID de la vacante
    
    // Actualiza el campo oculto 'id_vacante' con el valor seleccionado
    document.getElementById("id_vacante").value = selectedVacancyId;
} else {
    // Maneja el caso en el que no se proporcionó un ID de vacante
    console.error("No se proporcionó un ID de vacante en la URL.");
}

function guardarSolicitud() {
    const solicitudData = {
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value,
        telefono: document.getElementById("telefono").value,
        sexo: document.querySelector('input[name="sexo"]:checked').value,
        nivelEstudios: document.getElementById("nivelEstudios").value,
        linkedin: document.getElementById("linkedin").value,
        facebook: document.getElementById("facebook").value,
        correo: document.getElementById("correo").value,
        id_vacante: document.getElementById("id_vacante").value // Usar el ID de la vacante seleccionada
    };


    const camposRequeridos = [
        "nombre",
        "edad",
        "telefono",
        "sexo",
        "nivelEstudios",
        "linkedin",
        "facebook",
        "correo",
      ];
      
      for (const campo of camposRequeridos) {
        if (solicitudData[campo].length <= 0) {
          alert(`El campo ${campo} no puede estar vacío`);
          return;
        }
      }
      

    // if (solicitudData.nombre.length <= 0) {
    //     alert("El nombre no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.edad.length <= 0) {
    //     alert("La edad no puede estar vacia");
    //     return;
    // }

    // if (solicitudData.telefono.length <= 0) {
    //     alert("El telefono no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.sexo.length <= 0) {
    //     alert("El sexo no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.nivelEstudios.length <= 0) {
    //     alert("El nivel de estudios no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.linkedin.length <= 0) {
    //     alert("El linkedin no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.facebook.length <= 0) {
    //     alert("El facebook no puede estar vacio");
    //     return;
    // }

    // if (solicitudData.correo.length <= 0) {
    //     alert("El correo no puede estar vacio");
    //     return;
    // }


    // Realiza una solicitud POST al backend para guardar la vacante
    fetch('http://localhost:8081/solicitud/crear', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(solicitudData)
    })
    .then(response => {
        if (response.status === 201) {
            alert('Tu solicitud ha sido enviada correctamente');
            document.getElementById("mi-formulario").reset(); // Limpiar el formulario
            // Llama a la función para mostrar la tarjeta
            // Redirige o realiza otras acciones después de guardar la vacante
        } else {

            alert('Error al crear la solicitud');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error al crear la solicitud');
    });
}
