

document.getElementById("formularioLogin").addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username.trim()) {
        alert("El username no puede estar vacío");
        return; // Detener la ejecución si el username está vacío
    }

    if (!password.trim()) {
        alert("La contraseña no puede estar vacía");
        return; // Detener la ejecución si la contraseña está vacía
    }

    const credentials = {
        username: username,
        password: password
    };

    fetch("http://localhost:8081/authenticate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    })
    .then(response => {
        if (!response.ok) {
            alert("El usuario o contraseña es incorrecto");
            throw new Error("Error de autenticación1");
        }
        return response.json();
    })
    .then(data => {
        const token = data.token;
        localStorage.setItem("token", token);
        console.log("ACCEEDISTE EXITOSAMENTE")
        window.location.href = "admin.html";
    })
});
