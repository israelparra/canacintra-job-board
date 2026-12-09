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