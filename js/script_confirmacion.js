window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const nombre = params.get("nombre");
    const email = params.get("email");
    const fecha = params.get("fecha");
    const cantidad = params.get("cantidad");
    const categoria = params.get("categoria");
    const metodoPago = params.get("pago");

    // muestra los datos en la página:
    document.getElementById("nombre").textContent = nombre || "No disponible";
    document.getElementById("email").textContent = email || "No disponible";
    document.getElementById("fecha").textContent = fecha || "No disponible";
    document.getElementById("cantidad").textContent = cantidad || "No disponible";
    document.getElementById("categoria").textContent = categoria || "No disponible";
    document.getElementById("metodoPago").textContent = metodoPago || "No seleccionado";
};