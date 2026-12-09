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
        document.querySelector("ul").insertAdjacentHTML('beforeend', '<li class="item"><a href="' + menuMapping[item] + '.html">' + item + '</a></li>');
    }
});












document.addEventListener('DOMContentLoaded', function () {
    cargarEventos();
});

function cargarEventos() {
    fetch('http://localhost:8081/evento/obtenerEventos')  // Reemplaza con tu endpoint real
        .then(response => response.json())
        .then(data => {
            mostrarEventos(data);  // Llama a la función para mostrar los eventos
        })
        .catch(error => console.error('Error:', error));
}

function mostrarEventos(eventos) {
    const eventosContainer = document.getElementById('eventos-container');

    eventos.forEach(evento => {
        const eventoDiv = document.createElement('div');
        eventoDiv.classList.add('product');

        eventoDiv.innerHTML = `
            <img src="data:image/png;base64,${evento.imagen}" alt="">
            <div class="product-txt">
                <h3>${evento.titulo}</h3>
                <p>${evento.descripcion}</p>
                <a href="https://www.facebook.com/CanacintraObregon" class="btn-2">Informacion</a>
            </div>
        `;

        eventosContainer.appendChild(eventoDiv);
    });
}
