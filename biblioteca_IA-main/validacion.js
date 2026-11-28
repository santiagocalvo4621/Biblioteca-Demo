
function validarFormulario() {
    const nombre = document.getElementById("nombre").value;
    const segundoNombre = document.getElementById("segundo_nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;

    if (nombre.trim() === "" || segundoNombre.trim() === "" || apellido.trim() === "" || correo.trim() === "") {
        alert("Por favor, completa todos los campos");
        return false;
    }

    window.location.href = "bienvenida.html";

    return false;
}


