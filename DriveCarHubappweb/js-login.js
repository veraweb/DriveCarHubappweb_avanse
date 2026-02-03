/***********************
 * CAMBIAR FORMULARIOS
 ***********************/
function mostrarRegistro() {
  document.querySelector(".auth-card").style.display = "none";
  document.getElementById("registerCard").style.display = "block";
}

function mostrarLogin() {
  document.querySelector(".auth-card").style.display = "block";
  document.getElementById("registerCard").style.display = "none";
}

/***********************
 * REGISTRO
 ***********************/
document.getElementById("registerForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = registerName.value;
  const email = registerEmail.value;
  const password = registerPassword.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    alert("Este correo ya está registrado");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registro exitoso");
  mostrarLogin();
});

/***********************
 * LOGIN
 ***********************/
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = loginEmail.value;
  const password = loginPassword.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Credenciales incorrectas");
    return;
  }

  localStorage.setItem("loggedUser", JSON.stringify(user));
  window.location.href = "index.html";
});

/***********************
 * NAVBAR SESIÓN
 ***********************/
const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

if (loggedUser) {
  loginBtn && (loginBtn.style.display = "none");
  logoutBtn && (logoutBtn.style.display = "inline-block");
}

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("loggedUser");
  location.reload();
});

/***********************
 * RESERVA WHATSAPP
 ***********************/
function reservarVehiculo(nombre, precio) {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!user) {
    alert("Debes iniciar sesión para alquilar");
    window.location.href = "login.html";
    return;
  }

  const numero = "593969291791"; // WhatsApp con código país

  const mensaje = `
Hola 👋
Soy ${user.name}

Quiero reservar un vehículo 🚗

📌 Vehículo: ${nombre}
💲 Precio: ${precio} por día

Gracias.
`;

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

/***********************
 * OPINIONES
 ***********************/
const formOpinion = document.getElementById("opinionForm");
const listaOpiniones = document.getElementById("listaOpiniones");

if (formOpinion) {
  formOpinion.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreOpinion").value;
    const comentario = document.getElementById("comentarioOpinion").value;

    const opinion = document.createElement("div");
    opinion.classList.add("opinion");
    opinion.innerHTML = `<strong>${nombre}</strong><p>${comentario}</p>`;

    listaOpiniones.prepend(opinion);
    formOpinion.reset();
  });
}
