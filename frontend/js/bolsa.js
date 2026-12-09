 
const permissions = ["read:index", "read:bolsa", "read:contacto", "read:login", "read:admin"];
const menuMapping = {
    "Inicio": "index",
    "Bolsa de trabajo": "bolsa",
    "Contacto": "contacto",
    "Admin": "admin"
};

// Verificar si el usuario está logueado (tiene un token)
const isUserLoggedIn = localStorage.getItem("token") !== null;

Object.keys(menuMapping).forEach(function(item) {
    // Asegurarse de que la comparación sea insensible a mayúsculas y minúsculas
    if (item.toLowerCase() === "admin" && !isUserLoggedIn) {
        return;
    }

    if (permissions.includes("read:" + menuMapping[item].toLowerCase())) {
        document.querySelector("ul").insertAdjacentHTML('beforeend', '<li class="item"><a class="nav-link" href="' + menuMapping[item] + '.html">' + item + '</a></li>');
    }
});


// Variable global para almacenar el ID de la vacante seleccionada
let selectedVacancyId = null;

document.addEventListener("DOMContentLoaded", function () {

    obtenerCategorias();

    obtenerVacantes();


});



function crearDetallesVacante(vacante) {
    const detallesDiv = document.createElement('div');
    detallesDiv.classList.add('tuClase'); // Reemplaza 'tuClase' con el nombre de la clase que deseas agregar

    // Agregar un elemento h2 al comienzo de los detalles
    const tituloElement = document.createElement('h2');
    tituloElement.textContent = vacante.titulo;
    detallesDiv.appendChild(tituloElement);

    const detalles = [
        { label: 'ID', value: vacante.id_vacante },
        { label: 'Empresa', value: vacante.empresa },
        { label: 'Descripción', value: vacante.descripcion },
        { label: 'Experiencia (Mínima)', value: vacante.experiencia },
        { label: 'Estudio (mínimo requerido)', value: vacante.estudio },
        { label: 'Salario', value: vacante.salario },
        { label: 'Tipo (Tiempo)', value: vacante.tipo },
        { label: 'Correo', value: vacante.correo },
        { label: 'Telefono', value: vacante.telefono },
        { label: 'Ubicacion', value: vacante.ubicacion },
        { label: 'Categoria', value: vacante.categoria },
        { label: 'Espacio de Trabajo', value: vacante.espacio_trabajo },
        { label: 'Fecha Publicacion', value: vacante.fecha_publicacion }
    ];

    detalles.forEach((detalle) => {
        if (detalle.label !== 'ID') {
            const elemento = document.createElement('p');

 // Verifica si el detalle es el salario y si es nulo
 if (detalle.label === 'Salario' && detalle.value === null) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}
else if (detalle.label === 'Correo' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}else if (detalle.label === 'Experiencia (Mínima)' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}else if (detalle.label === 'Estudio (mínimo requerido)' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}else if (detalle.label === 'Telefono' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}else if (detalle.label === 'Espacio de Trabajo' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;
}
else if (detalle.label === 'Ubicacion' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;

}else if (detalle.label === 'Tipo (Tiempo)' && (!detalle.value || detalle.value.trim() === '')) {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> no proporcionado por la empresa`;
}                   
else {
    elemento.innerHTML = `<strong>${detalle.label}:</strong> ${detalle.value}`;
}

detallesDiv.appendChild(elemento);
        }
    });

    // Agregar un botón para abrir el modal con la imagen al hacer clic
    const verFlyerButton = document.createElement('button');
    verFlyerButton.textContent = 'HAZ CLIC para ver el flyer';
    verFlyerButton.classList.add('btn', 'custom-button');
    verFlyerButton.addEventListener('click', () => {
        abrirModal(vacante.imagenBase64);
    });

    detallesDiv.appendChild(verFlyerButton);

    // Agregar un botón para solicitar la vacante
    const solicitarButton = document.createElement('button');
    solicitarButton.textContent = 'Solicitar Vacante';
    solicitarButton.classList.add('btn', 'custom-button2');
    solicitarButton.addEventListener('click', () => {
        const vacancyId = vacante.id_vacante;
        window.location.href = `solicitud.html?id_vacante=${vacancyId}`;
    });

    detallesDiv.appendChild(solicitarButton);

    return detallesDiv;
}

function abrirModal(imagenBase64) {
    const modal = document.getElementById('myModal');
    const modalImage = document.getElementById('modalImage');

    modal.style.display = 'block';
    modalImage.src = `data:image/png;base64,${imagenBase64}`;

    const closeModalButton = document.getElementById('closeModal');
    closeModalButton.onclick = () => {
        modal.style.display = 'none';

    };
    closeModalButton.style.color = '#ff0000'; // Puedes ajustar este código de color según tus preferencias
    // Obtener la resolución de la pantalla
    const screenWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;

 
        // Código para resoluciones menores o iguales a 768
        modalImage.style.width = '100%'; // Ajusta el ancho según tus necesidades
        modalImage.style.maxWidth = '400px'; // Ajusta el ancho máximo según tus necesidades
        modalImage.style.height = 'auto'; // Esto mantiene la proporción original de la imagen
        modalImage.style.marginTop = '150px'; // Ajusta el margen superior de la imagen según tus necesidades
  


}






// Función para crear elementos de detalles de una vacante
function crearDetallesVacante2(vacante) {
    const detallesDiv = document.createElement('div');
    // Agregar un elemento h2 al comienzo de los detalles
    const tituloElement = document.createElement('h2');
    tituloElement.textContent = vacante.titulo; // Puedes personalizar el texto del título según tus necesidades
    detallesDiv.appendChild(tituloElement);

    const detalles = [

        { label: 'Empresa', value: vacante.empresa },
        { label: 'Categoria', value: vacante.categoria },
        { label: 'Descripción', value: vacante.descripcion }
        // Agrega más campos aquí si es necesario
    ];

    detalles.forEach((detalle) => {
        const elemento = document.createElement('p');
        elemento.innerHTML = `<strong>${detalle.label}:</strong> ${detalle.value}`;
        detallesDiv.appendChild(elemento);
    });

    return detallesDiv;
}




function obtenerVacantes() {
    fetch('http://localhost:8081/admin/obtenerDTO')
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}





var keyword = "";
// Agrega el event listener al input con id "palabraClave"

var palabraClaveInput = document.getElementById("palabraClave");
palabraClaveInput.addEventListener("keydown", handleKeyPress);


function handleKeyPress(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Prevent the default form submission behavior
        keyword = palabraClaveInput.value.trim(); // Asigna el valor a la variable global keyword

        // Check if the keyword is not empty before calling buscarVacantesPorPalabraClave
        if (keyword !== "") {
            aplicarFiltros();
        }
    }
}











var salarioOptionsVisible = false;
var categoriaOptionsVisible = false;

function actualizarEstilosVacanteSeleccionada() {
    var vacanteSeleccionada = document.querySelector('.vacante-seleccionada');

    if (vacanteSeleccionada) {
        if (salarioOptionsVisible && esDesplegado("salarioOptions") ||
            categoriaOptionsVisible && esDesplegado("categoriaOptions")) {
            vacanteSeleccionada.style.top = '500px'; // Ajusta el valor según sea necesario
            vacanteSeleccionada.style.transition = 'top 0.5s ease'; // Agrega un efecto de transición suave
        } else {
            vacanteSeleccionada.style.top = ''; // Restaura el valor predeterminado
            vacanteSeleccionada.style.transition = ''; // Restaura la transición
        }
    }
}

function esDesplegado(id) {
    var elemento = document.getElementById(id);
    return elemento.style.display === "block" && elemento.offsetParent !== null;
}

function mostrarSalarios2() {
    var salarioOptions = document.getElementById("salarioOptions");
    var salarioSelect = document.getElementById("salario");
    var vacantesContainer2 = document.getElementById('vacantesContainer2');

    // Oculta el elemento de categoría al mostrar salarios
    var categoriaOptions = document.getElementById("categoriaOptions");
    categoriaOptions.style.display = "none";

    salarioOptions.style.display = "block";
    salarioSelect.size = salarioSelect.options.length;
    salarioOptionsVisible = esDesplegado("salarioOptions");
    categoriaOptionsVisible = false;

    // Llama a la función para actualizar los estilos de .vacante-seleccionada
    actualizarEstilosVacanteSeleccionada();
}

function mostrarCategorias2() {
    var categoriaOptions = document.getElementById("categoriaOptions");
    var categoriaSelect = document.getElementById("categoria");
    var vacantesContainer2 = document.getElementById('vacantesContainer2');

    // Oculta el elemento de salario al mostrar categorías
    var salarioOptions = document.getElementById("salarioOptions");
    salarioOptions.style.display = "none";

    categoriaOptions.style.display = "block";
    categoriaSelect.size = categoriaSelect.options.length;
    categoriaOptionsVisible = esDesplegado("categoriaOptions");
    salarioOptionsVisible = false;

    // Llama a la función para actualizar los estilos de .vacante-seleccionada
    actualizarEstilosVacanteSeleccionada();
}


























var salarioSeleccionado = null;
var categoriaSeleccionada = null;
function aplicarSalario() {
    // Obtener el elemento select y el valor seleccionado
    var selectSalario = document.getElementById("salario");
    // Eliminar el botón "Volver" si ya existe
    btnVolver = document.getElementById('btnVolver');
    if (btnVolver) {
        btnVolver.remove();
        console.log("boton removido de salario");
    }

    // Verificar si se ha seleccionado un salario
    if (selectSalario.selectedIndex !== 0) {
        // Eliminar el botón "Volver" si ya existe


        // Obtener el valor seleccionado
        salarioSeleccionado = selectSalario.options[selectSalario.selectedIndex].text;

        // Actualizar el texto del botón "Salario v" con el valor seleccionado
        var botonSalario = document.querySelector("button[onclick='mostrarSalarios2()']");
        botonSalario.textContent = "Salario: " + salarioSeleccionado;

        // Ocultar el div salarioOptions
        var salarioOptionsDiv = document.getElementById("salarioOptions");
        salarioOptionsDiv.style.display = "none";

        // Llamar a la función para aplicar filtros
        aplicarFiltros();
    }
    // Si no se seleccionó ningún salario, no se hace nada.
    var salarioOptionsDiv = document.getElementById("salarioOptions");
    salarioOptionsDiv.style.display = "none";
    actualizarEstilosVacanteSeleccionada();
}





function aplicarCategoria() {
    var selectCategoria = document.getElementById("categoria");
    btnVolver = document.getElementById('btnVolver');
    if (btnVolver) {
        btnVolver.remove();
        console.log("boton removido de salario");
    }
    // Verificar si se ha seleccionado un salario
    if (selectCategoria.selectedIndex !== 0) {
        // Log para mostrar el salario seleccionado en la consola


        // Obtener el valor seleccionado
        categoriaSeleccionada = selectCategoria.options[selectCategoria.selectedIndex].text;

        // Actualizar el texto del botón "Salario v" con el valor seleccionado
        var botonCategoria = document.querySelector("button[onclick='mostrarCategorias2()']");
        botonCategoria.textContent = "Categoria: " + categoriaSeleccionada;

        // Ocultar el div salarioOptions
        var cateogiraOptionsDiv = document.getElementById("categoriaOptions");
        cateogiraOptionsDiv.style.display = "none";

        // Llamar a la función para aplicar filtros
        aplicarFiltros();
        // Eliminar el botón "Volver" si ya existe
        if (btnVolver) {
            btnVolver.remove();
            btnVolver = null;
        }
    }
    // Si no se seleccionó ningún salario, no se hace nada.
    var cateogiraOptionsDiv = document.getElementById("categoriaOptions");
    cateogiraOptionsDiv.style.display = "none";
    actualizarEstilosVacanteSeleccionada()
}

function limpiarPalabraClave() {

    var palabraClaveInput = document.getElementById("palabraClave");
    palabraClaveInput.value = ""; // Limpia el contenido del campo de entrada
    aplicarFiltros();

    btnVolver = document.getElementById('btnVolver');
    if (btnVolver) {
        btnVolver.remove();
        console.log("boton removido de salario");
    }

}

function aplicarFiltros() {
    var keyword = document.getElementById("palabraClave").value;
    footer.style.marginTop = '';
    currentPage = 1;
    // Verificar si se han seleccionado tanto salario como categoría y palabra clave
    if (keyword !== "" && salarioSeleccionado !== null && categoriaSeleccionada !== null) {
        // Realizar la búsqueda con ambos filtros aplicados
        buscarVacantesPorClaveSalarioYCategoria(keyword, salarioSeleccionado, categoriaSeleccionada);
    } else if (keyword !== "" && salarioSeleccionado !== null) {
        // Realizar la búsqueda con ambos filtros aplicados
        buscarVacantesPorClaveSalario(keyword, salarioSeleccionado);
    } else if (keyword !== "" && categoriaSeleccionada !== null) {
        // Realizar la búsqueda con ambos filtros aplicados
        buscarVacantesPorClaveYCategoria(keyword, categoriaSeleccionada);
    } else if (salarioSeleccionado !== null && categoriaSeleccionada !== null) {
        // Realizar la búsqueda con ambos filtros aplicados
        buscarVacantesPorSalarioYCategoria(salarioSeleccionado, categoriaSeleccionada);
    } else if (salarioSeleccionado !== null) {
        // Realizar la búsqueda solo por salario
        buscarVacantesPorSalario(salarioSeleccionado);
    } else if (categoriaSeleccionada !== null) {
        // Realizar la búsqueda solo por categoría
        buscarVacantesPorCategoria(categoriaSeleccionada);
    } else if (keyword !== "") {
        // Realizar la búsqueda solo por palabra clave
        buscarVacantesPorPalabraClave(keyword);
    } else {
        // Mostrar un mensaje de error o manejar el caso en el que no se haya seleccionado ningún filtro.
        obtenerVacantes();
    }
}


function buscarVacantesPorClaveYCategoria(keyword, categoria) {
    fetch(`http://localhost:8081/admin/buscarPorClaveYCategoria/${keyword}/${categoria}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
               


            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}


function buscarVacantesPorClaveSalario(keyword, salario) {
    fetch(`http://localhost:8081/admin/buscarPorClaveSalario/${keyword}/${salario}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
              

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}

function buscarVacantesPorClaveSalarioYCategoria(keyword, salario, categoria) {
    fetch(`http://localhost:8081/admin/buscarPorClaveSalarioYCategoria/${keyword}/${salario}/${categoria}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
          

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}

function buscarVacantesPorPalabraClave(keyword) {

    if (/\d/.test(keyword)) {
        // Mostrar sugerencias si la palabra clave contiene dígitos
        if (data.length === 0) {
            mostrarSugerencias();
        } else {
            mostrarVacantes(data);
           
        }

        return;
    }

    fetch(`http://localhost:8081/admin/buscarVacantes/${keyword}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
                

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}

function buscarVacantesPorSalarioYCategoria(salario, categoria) {
    fetch(`http://localhost:8081/admin/buscarPorSalarioYCategoria/${salario}/${categoria}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
                

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}


function buscarVacantesPorSalario(salario) {
    fetch(`http://localhost:8081/admin/buscarPorRangoSalario/${salario}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
             


            }

        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}


function buscarVacantesPorCategoria(categoria) {
    fetch(`http://localhost:8081/admin/buscarVacantesCategoria/${categoria}`)
        .then(handleResponse)
        .then(function (data) {
            if (data.length === 0) {
                mostrarSugerencias();
            } else {
                mostrarVacantes(data);
            
                // Aplicar margin-top si solo hay un elemento

            }
        })
        .catch(function (error) {
            mostrarSugerencias(); // Llama a mostrarSugerencias en caso de error
        });
}


function handleResponse(response) {
    if (response.ok) {
        return response.json();
    } else {
        throw new Error('Error en la solicitud');
    }
}

function handleError(error) {
    alert('Ocurrió un error: ' + error.message);
}



// Definir currentPage y totalPages como variables globales
let currentPage = 1; // Se inicia desde la página 1
let totalPages = 1; // Se inicializa con un valor por defecto
let btnVolver; // Declarar btnVolver fuera de la función para que sea accesible en todo el ámbito
let footer = document.querySelector('footer');

// Cantidad de elementos por página
const itemsPerPage = 10; // Establece el número de vacantes por página
function mostrarVacantes(vacantesData) {
    nextButton.disabled = false;

    if (vacantesData.length === 0) {
        // Si no hay vacantes, establecer la paginación en "1/1" y ocultar los elementos relacionados
        const pageNumbers = document.getElementById('pageNumbers');
        pageNumbers.textContent = `1 / 1`;


        return;
    }
    pagination.classList.remove('hidden');
    pagination.classList.add('visible');
    vacantes = vacantesData; // Almacena las vacantes en la variable global
    const vacantesContainer = document.getElementById('vacantesContainer');
    const vacantesContainer2 = document.getElementById('vacantesContainer2');
    vacantesContainer.innerHTML = '';
    vacantesContainer2.innerHTML = '';
    const sugerenciasDiv = document.getElementById('sugerencias');
    sugerenciasDiv.style.display = 'none';

    // Divide las vacantes en páginas
    const totalPages = Math.ceil(vacantes.length / itemsPerPage);




    // Calcula el índice de inicio y fin para la página actual
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, vacantes.length);

    // Verificar si el botón "Volver" ya existe
    btnVolver = document.getElementById('btnVolver');
    // Aplicar margin-top si solo hay un elemento

    // Attach click event to vacantesContainer using event delegation
    vacantesContainer.addEventListener('click', function (event) {
        const targetVacante = event.target.closest('.vacante');
        if (targetVacante) {
            const vacante = vacantes.find(v => v.id_vacante === parseInt(targetVacante.getAttribute('data-id')));
            if (vacante) {
                selectedVacancyId = vacante.id_vacante;

                // Check window width and handle accordingly
                if (window.innerWidth <= 768 || window.innerWidth <= 991) {
                    const vacantesContainer = document.getElementById('vacantesContainer');
                    const pagination = document.getElementById('pagination');

                    const contenidoOriginal = vacantesContainer.innerHTML;

                    vacantesContainer.innerHTML = '';

                    pagination.classList.remove('visible');
                    pagination.classList.add('hidden');
                    // Verifica si el botón no existe antes de crearlo
                    if (!btnVolver) {
                       
                        btnVolver = document.createElement('button');
                        btnVolver.textContent = 'Volver';
                        btnVolver.id = 'btnVolver';
                        btnVolver.classList.add('button.custom-button3'); // Reemplaza 'miClase' con el nombre de la clase que desees
                        // Agrega un margen superior al footer
                        footer.style.marginTop = '1600px'; // Puedes ajustar el valor según tus necesidades



                        const divColor = document.querySelector('.contenedor');

                        if (divColor) {
                            divColor.appendChild(btnVolver);
                        }

                        btnVolver.addEventListener('click', function () {
                            vacantesContainer.innerHTML = contenidoOriginal;
                            vacantesContainer2.innerHTML = '';
                            btnVolver.remove();
                            btnVolver = null;
                            pagination.classList.remove('hidden');
                            pagination.classList.add('visible');




                            footer.style.marginTop = ''; // Reemplaza '20px' con el valor de margen que desees



                        });
                    }
                }

                vacantesContainer2.innerHTML = '';


                const vacanteSeleccionadaDiv = document.createElement('div');
                vacanteSeleccionadaDiv.classList.add('vacante-seleccionada');
                const detallesVacante = crearDetallesVacante(vacante);
                vacanteSeleccionadaDiv.appendChild(detallesVacante);
                vacantesContainer2.appendChild(vacanteSeleccionadaDiv);
                actualizarEstilosVacanteSeleccionada();

            }
        }
    });

    for (let i = startIndex; i < endIndex; i++) {
        const vacante = vacantes[i];
        const vacanteDiv = document.createElement('div');
        vacanteDiv.classList.add('vacante');

        // Agregar un atributo personalizado para el ID de la vacante
        vacanteDiv.setAttribute('data-id', vacante.id_vacante);

        const detallesVacante = crearDetallesVacante2(vacante);
        vacanteDiv.appendChild(detallesVacante);

        vacantesContainer.appendChild(vacanteDiv);
    }

    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.textContent = `${currentPage} / ${totalPages}`;

    // Verificar el número de elementos por página de la paginación
    const elementosPorPagina = endIndex - startIndex;

    // Aplicar diferentes márgenes superiores según el número de elementos por página
    switch (elementosPorPagina) {
        case 1:
            pagination.style.marginTop = '800px'; // Ajusta el valor según tus necesidades para 1 elemento por página
            break;
        case 2:
            pagination.style.marginTop = '600px'; // Ajusta el valor según tus necesidades para 2 elementos por página
            break;
        case 3:
            pagination.style.marginTop = '300px'; // Ajusta el valor según tus necesidades para 3 elementos por página
            break;
        default:
            pagination.style.marginTop = ''; // Elimina el margen superior en otros casos
            break;
    }
 
}



// Función para alternar las clases hidden y visible en el elemento con id pagination
function togglePagination() {
    var pagination = document.getElementById('pagination');

    // Alternar las clases
    if (pagination.classList.contains('hidden')) {
        pagination.classList.remove('hidden');
        pagination.classList.add('visible');
    } else {
        pagination.classList.remove('visible');
        pagination.classList.add('hidden');
    }
}

// Llamada a la función cuando sea necesario
// Por ejemplo, puedes llamar a togglePagination() en respuesta a algún evento o acción

// Manejador de eventos para el botón "Anterior"
const prevButton = document.getElementById('prevButton');
prevButton.addEventListener('click', function () {
    if (currentPage > 1) {
        currentPage--;
        mostrarVacantes(vacantes); // Reutiliza la función para actualizar la página
    }
});

// Manejador de eventos para el botón "Siguiente"
const nextButton = document.getElementById('nextButton');
nextButton.addEventListener('click', function () {
    const totalPages = Math.ceil(vacantes.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        mostrarVacantes(vacantes); // Reutiliza la función para actualizar la página
    }
});
 

function mostrarSugerencias() {
    const sugerenciasDiv = document.getElementById('sugerencias');
    sugerenciasDiv.style.display = 'block';

    // Limpiar contenido previo
    const vacantesContainer = document.getElementById('vacantesContainer');
    const vacantesContainer2 = document.getElementById('vacantesContainer2');
    vacantesContainer.innerHTML = '';
    vacantesContainer2.innerHTML = '';
    // Si no hay vacantes, establecer la paginación en "1/1" y ocultar los elementos relacionados
    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.textContent = `1 / 1`;
    nextButton.disabled = true;

}





// Guarda el texto original del botón de categoría
var botonCategoriaOriginalText = document.querySelector("button[onclick='mostrarCategorias2()']").textContent;

function limpiarCategoria() {
    var categoriaSelect = document.getElementById("categoria");

    // Verificar si hay un salario seleccionado
    if (categoriaSelect.selectedIndex !== 0) {
        btnVolver = document.getElementById('btnVolver');
        if (btnVolver) {
            btnVolver.remove();
           
        }
        // Restablecer el valor seleccionado al valor inicial (generalmente 0 para la primera opción)
        categoriaSelect.selectedIndex = 0;

        // Restaurar el texto original del botón de salario
        var botonCategoria = document.querySelector("button[onclick='mostrarCategorias2()']");
        botonCategoria.textContent = botonCategoriaOriginalText;

        // Ocultar el div de opciones de categoría
        var categoriaOptionsDiv = document.getElementById("categoriaOptions");
        categoriaOptionsDiv.style.display = "none";

        // Establecer salarioSeleccionado a null
        categoriaSeleccionada = null;

        // Llamar a aplicarFiltros solo si hay un salario seleccionado
        aplicarFiltros();
    }
    // No necesitas un bloque else si no quieres hacer nada cuando no hay salario seleccionado.
    // Siempre ocultar el div de opciones de categoría
    var categoriaOptionsDiv = document.getElementById("categoriaOptions");
    categoriaOptionsDiv.style.display = "none";
    actualizarEstilosVacanteSeleccionada()

}



// Guarda el texto original del botón de salario
var botonSalarioOriginalText = document.querySelector("button[onclick='mostrarSalarios2()']").textContent;

function limpiarSalario() {
    // Obtener el elemento select
    var salarioSelect = document.getElementById("salario");


    // Verificar si hay un salario seleccionado
    if (salarioSelect.selectedIndex !== 0) {
        btnVolver = document.getElementById('btnVolver');
        if (btnVolver) {
            btnVolver.remove();
            
        }
        // Restablecer el valor seleccionado al valor inicial (generalmente 0 para la primera opción)
        salarioSelect.selectedIndex = 0;

        // Restaurar el texto original del botón de salario
        var botonSalario = document.querySelector("button[onclick='mostrarSalarios2()']");
        botonSalario.textContent = botonSalarioOriginalText;

        // Ocultar el div de opciones de categoría
        var salarioOptionsDiv = document.getElementById("salarioOptions");
        salarioOptionsDiv.style.display = "none";

        // Establecer salarioSeleccionado a null
        salarioSeleccionado = null;

        // Llamar a aplicarFiltros solo si hay un salario seleccionado
        aplicarFiltros();
    }
    // No necesitas un bloque else si no quieres hacer nada cuando no hay salario seleccionado.
    // Siempre ocultar el div de opciones de categoría
    var salarioOptionsDiv = document.getElementById("salarioOptions");
    salarioOptionsDiv.style.display = "none";
    actualizarEstilosVacanteSeleccionada()
}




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


        })
        .catch(error => {
            console.error(error);
            // Puedes manejar el error aquí, por ejemplo, mostrar un mensaje de error en caso de que falle la llamada.
        });
}












