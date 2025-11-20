document.getElementById("contactoForm").addEventListener("submit", function(event) {

    const nombreApellido = document.getElementById("nombreApellido").value.trim();
    const email = document.getElementById("email").value.trim();

// Solo letras y espacios
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

    if (!soloLetras.test(nombreApellido)) {
        alert("El campo Nombre y Apellido solo puede contener letras y espacios.");
        event.preventDefault();
        return;
    }

// Formato email válido
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        alert("Por favor ingresa un correo electrónico válido.");
        event.preventDefault();
        return;
    }

    alert("Formulario enviado correctamente!");
});