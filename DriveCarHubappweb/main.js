// ===== VERIFICAR SESIÓN =====
function estaLogueado() {
  return localStorage.getItem("usuarioLogueado") === "true";
}

// ===== RESERVAR VEHÍCULO =====
function reservarVehiculo(nombre, precio) {
  if (!estaLogueado()) {
    alert("Debes iniciar sesión para alquilar");
    window.location.href = "login.html";
    return;
  }

  const telefono = "5939XXXXXXXX"; // TU NÚMERO
  const mensaje = `Hola, quiero alquilar el ${nombre} por ${precio}`;
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");
}

// ===== CERRAR SESIÓN =====
function cerrarSesion() {
  localStorage.removeItem("usuarioLogueado");
  localStorage.removeItem("usuarioEmail");
  localStorage.removeItem("usuarioNombre");

  window.location.href = "login.html";
}

// ===== SI YA ESTÁ LOGUEADO, NO VOLVER A LOGIN =====
if (window.location.pathname.includes("login.html") && estaLogueado()) {
  window.location.href = "index.html";
}
