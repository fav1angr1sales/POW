/* ==========================================================
   Semillas del Putumayo - Lógica en JavaScript
   Cada bloque revisa si el elemento existe en la página,
   así un solo archivo sirve para las 5 páginas.
   ========================================================== */

"use strict";

/* ---------- 1. Preferencias guardadas (localStorage) ---------- */
// Clave bajo la que se guardan las preferencias del usuario
const CLAVE_PREFS = "semillas_prefs";

// Lee las preferencias; si no hay, devuelve valores por defecto
function leerPrefs() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_PREFS)) || { tema: "light", letra: 100 };
  } catch (e) {
    return { tema: "light", letra: 100 };
  }
}

function guardarPrefs(prefs) {
  localStorage.setItem(CLAVE_PREFS, JSON.stringify(prefs));
}

// Aplica tema y tamaño de letra al documento
function aplicarPrefs() {
  const prefs = leerPrefs();
  document.documentElement.setAttribute("data-theme", prefs.tema);
  document.documentElement.style.fontSize = prefs.letra + "%";
  const btnTema = document.getElementById("btnTema");
  if (btnTema) btnTema.textContent = prefs.tema === "dark" ? "☀️" : "🌙";
}

aplicarPrefs();

document.addEventListener("DOMContentLoaded", () => {
  aplicarPrefs();

  // Botón modo oscuro / claro
  const btnTema = document.getElementById("btnTema");
  if (btnTema) {
    btnTema.addEventListener("click", () => {
      const prefs = leerPrefs();
      prefs.tema = prefs.tema === "dark" ? "light" : "dark";
      guardarPrefs(prefs);
      aplicarPrefs();
    });
  }

  // Botones para agrandar / reducir la letra (accesibilidad)
  const btnMas = document.getElementById("btnLetraMas");
  const btnMenos = document.getElementById("btnLetraMenos");
  if (btnMas && btnMenos) {
    btnMas.addEventListener("click", () => cambiarLetra(10));
    btnMenos.addEventListener("click", () => cambiarLetra(-10));
  }

  // Año automático en el pie de página
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  iniciarReveal();
  iniciarContadores();
  iniciarClima();
  iniciarGaleria();
  iniciarFormulario();
  iniciarAdopcion();
});

function cambiarLetra(delta) {
  const prefs = leerPrefs();
  prefs.letra = Math.min(130, Math.max(80, prefs.letra + delta));
  guardarPrefs(prefs);
  aplicarPrefs();
}

/* ---------- 2. Animación de aparición al hacer scroll ---------- */
function iniciarReveal() {
  const elementos = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  elementos.forEach((el) => observador.observe(el));
}

/* ---------- 3. Contadores animados ---------- */
function iniciarContadores() {
  const contadores = document.querySelectorAll(".contador");
  contadores.forEach((c) => {
    const meta = parseInt(c.dataset.meta, 10);
    let actual = 0;
    const paso = Math.max(1, Math.ceil(meta / 60));
    const timer = setInterval(() => {
      actual += paso;
      if (actual >= meta) {
        actual = meta;
        clearInterval(timer);
      }
      c.textContent = actual.toLocaleString("es-CO");
    }, 30);
  });
}

/* ---------- 4. Consumo de API externa: clima de Mocoa ---------- */
// API gratuita Open-Meteo (no necesita llave): https://open-meteo.com
function iniciarClima() {
  const caja = document.getElementById("clima");
  if (!caja) return;

  const url = "https://api.open-meteo.com/v1/forecast" +
    "?latitude=1.1478&longitude=-76.6469" +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
    "&timezone=America%2FBogota";

  // Traducción simple de los códigos de clima de la API
  const descripcion = (codigo) => {
    if (codigo === 0) return "☀️ Despejado";
    if (codigo <= 3) return "⛅ Parcialmente nublado";
    if (codigo <= 48) return "🌫️ Neblina";
    if (codigo <= 67) return "🌧️ Lluvia";
    if (codigo <= 82) return "🌦️ Aguaceros";
    return "⛈️ Tormenta";
  };

  fetch(url)
    .then((respuesta) => {
      if (!respuesta.ok) throw new Error("Error " + respuesta.status);
      return respuesta.json();
    })
    .then((datos) => {
      const c = datos.current;
      caja.innerHTML = `
        <div class="clima-temp">${Math.round(c.temperature_2m)}°C</div>
        <p class="mb-1 fw-bold">${descripcion(c.weather_code)}</p>
        <p class="mb-0 small">💧 Humedad: ${c.relative_humidity_2m}% &nbsp;|&nbsp; 💨 Viento: ${c.wind_speed_10m} km/h</p>`;
    })
    .catch(() => {
      // Si falla la API, mostramos un mensaje amable
      caja.innerHTML = "<p class='mb-0'>No pudimos cargar el clima en este momento. Intenta de nuevo más tarde.</p>";
    });
}

/* ---------- 5. Galería interactiva (filtros + modal) ---------- */
function iniciarGaleria() {
  const botones = document.querySelectorAll("[data-filtro]");
  const items = document.querySelectorAll(".galeria-item");
  if (!botones.length) return;

  // Filtrar por categoría
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const filtro = boton.dataset.filtro;
      botones.forEach((b) => b.classList.remove("active"));
      boton.classList.add("active");
      items.forEach((item) => {
        const mostrar = filtro === "todos" || item.dataset.categoria === filtro;
        item.parentElement.classList.toggle("galeria-oculta", !mostrar);
      });
    });
  });

  // Abrir modal con la información de la imagen
  const modal = document.getElementById("modalGaleria");
  if (modal) {
    items.forEach((item) => {
      item.addEventListener("click", () => {
        document.getElementById("modalTitulo").textContent = item.dataset.titulo;
        document.getElementById("modalTexto").textContent = item.dataset.texto;
        const visual = document.getElementById("modalVisual");
        visual.className = "galeria-item " + item.dataset.clase;
        visual.innerHTML = item.dataset.emoji;
        new bootstrap.Modal(modal).show();
      });
    });
  }
}

/* ---------- 6. Formulario de contacto con validación ---------- */
function iniciarFormulario() {
  const form = document.getElementById("formContacto");
  if (!form) return;

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const telefono = document.getElementById("telefono");
  const mensaje = document.getElementById("mensaje");
  const acepto = document.getElementById("acepto");
  const contador = document.getElementById("contadorMensaje");

  // Expresiones regulares para validar
  const reCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const reTelefono = /^3\d{9}$/; // celular colombiano: 10 dígitos que empiezan por 3

  // Marca un campo como válido o inválido (clases de Bootstrap)
  function marcar(campo, esValido) {
    campo.classList.toggle("is-valid", esValido);
    campo.classList.toggle("is-invalid", !esValido);
    return esValido;
  }

  // Validaciones por campo
  const validar = {
    nombre: () => marcar(nombre, nombre.value.trim().length >= 3),
    correo: () => marcar(correo, reCorreo.test(correo.value.trim())),
    telefono: () => marcar(telefono, telefono.value.trim() === "" || reTelefono.test(telefono.value.trim())),
    mensaje: () => marcar(mensaje, mensaje.value.trim().length >= 10),
    acepto: () => marcar(acepto, acepto.checked)
  };

  // Validación en tiempo real al escribir
  [nombre, correo, telefono, mensaje].forEach((campo) => {
    campo.addEventListener("input", () => validar[campo.id]());
  });
  acepto.addEventListener("change", validar.acepto);

  // Contador de caracteres del mensaje
  mensaje.addEventListener("input", () => {
    contador.textContent = mensaje.value.length + " / 500";
  });

  // Recordar el nombre y correo del usuario (preferencia local)
  const guardado = JSON.parse(localStorage.getItem("semillas_contacto") || "{}");
  if (guardado.nombre) nombre.value = guardado.nombre;
  if (guardado.correo) correo.value = guardado.correo;

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const todoOk = [validar.nombre(), validar.correo(), validar.telefono(), validar.mensaje(), validar.acepto()]
      .every(Boolean);
    const alerta = document.getElementById("alertaForm");

    if (!todoOk) {
      alerta.className = "alert alert-danger mt-3";
      alerta.textContent = "Revisa los campos marcados en rojo antes de enviar.";
      return;
    }

    // Guardamos nombre y correo para la próxima visita
    localStorage.setItem("semillas_contacto",
      JSON.stringify({ nombre: nombre.value.trim(), correo: correo.value.trim() }));

    // Como el sitio es estático (sin servidor), simulamos el envío
    alerta.className = "alert alert-success mt-3";
    alerta.textContent = "¡Gracias, " + nombre.value.trim() + "! Recibimos tu mensaje y te responderemos pronto.";
    mensaje.value = "";
    telefono.value = "";
    acepto.checked = false;
    contador.textContent = "0 / 500";
    [mensaje, telefono, acepto].forEach((c) => c.classList.remove("is-valid", "is-invalid"));
  });
}

/* ---------- 7. Adopta un árbol (se guarda en localStorage) ---------- */
function iniciarAdopcion() {
  const form = document.getElementById("formAdopta");
  if (!form) return;

  const CLAVE = "semillas_arboles";
  const nombre = document.getElementById("adNombre");
  const especie = document.getElementById("adEspecie");
  const lista = document.getElementById("listaArboles");
  const total = document.getElementById("totalArboles");

  const leer = () => {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || []; }
    catch (e) { return []; }
  };

  // Dibuja la lista de árboles adoptados
  function mostrar() {
    const arboles = leer();
    total.textContent = arboles.length;
    lista.innerHTML = arboles.length
      ? arboles.map((a) => `<li class="list-group-item">🌳 <strong>${a.especie}</strong> · ${a.nombre} · ${a.fecha}</li>`).join("")
      : "<li class='list-group-item'>Aún no has adoptado ningún árbol.</li>";
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const valido = nombre.value.trim().length >= 3;
    nombre.classList.toggle("is-invalid", !valido);
    if (!valido) return;
    const arboles = leer();
    arboles.push({
      nombre: nombre.value.trim(),
      especie: especie.value,
      fecha: new Date().toLocaleDateString("es-CO")
    });
    localStorage.setItem(CLAVE, JSON.stringify(arboles));
    mostrar();
  });

  document.getElementById("btnLimpiar").addEventListener("click", () => {
    localStorage.removeItem(CLAVE);
    mostrar();
  });

  mostrar();
}
