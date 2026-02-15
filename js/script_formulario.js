function enviarDatos() {
    var nombre = document.getElementById("nombre").value;
    var email = document.getElementById("email").value;
    var fecha = document.getElementById("fecha");
    var fechaTexto = fecha.options[fecha.selectedIndex].text; // Obtenemos la fecha como texto
    var cantidad = document.getElementById("cantidad").value;
    var categoria = document.getElementById("categoria").value;
    var metodoPago = document.querySelector('input[name="pago"]:checked');
    var terminos = document.getElementById("terminos").checked; // Comprobar si el checkbox está marcado

   // Validación: Comprobar que todos los campos estén llenos
    if (!nombre || !email || !fechaTexto || !cantidad || !categoria || !metodoPago) {
        alert("Por favor, completa todos los campos.");
        return;  // Si algún campo está vacío, no se hace la redirección
    }

    // Validación para el checkbox de términos y condiciones
    if (!terminos) {
        alert("Por favor, acepta los términos y condiciones.");
        return;  // Si no se ha marcado el checkbox de términos, no se hace la redirección
    }

    // Si todo está correcto, redirigimos a la página de confirmación con los datos
    var metodoPagoTexto = metodoPago ? metodoPago.value : "No seleccionado"; // Si no hay método de pago, asigna un valor por defecto
    window.location.href = "confirmacion.html?" +
        "nombre=" + encodeURIComponent(nombre) +
        "&email=" + encodeURIComponent(email) +
        "&fecha=" + encodeURIComponent(fechaTexto) +
        "&cantidad=" + encodeURIComponent(cantidad) +
        "&categoria=" + encodeURIComponent(categoria) +
        "&pago=" + encodeURIComponent(metodoPagoTexto);
}

//-----------------------------------------------------------------------------------------------  asteriscos rojos (detalle estético voluntario)

window.onload = function() {
    // Seleccionamos todos los elementos de texto que contienen un asterisco
    document.querySelectorAll('label').forEach(element => {
        // Reemplazar todos los asteriscos * por un span con color rojo
        element.innerHTML = element.innerHTML.replace(/\*/, '<span style="color: red;">*</span>');
    });
};
