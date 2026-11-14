# Documentación técnica

## Requisitos del enunciado y dónde se cumplen
| Requisito | Dónde |
|---|---|
| 5 páginas interconectadas y navegación consistente | 5 HTML con el mismo navbar y footer |
| Mobile-first y HTML5 semántico | `style.css` (`@media (min-width)`), `header/nav/main/section/footer` |
| Formulario con validación | `contacto.html` → `iniciarFormulario()` |
| Galería interactiva | `especies.html` → `iniciarGaleria()` (filtros + modal) |
| API externa | `iniciarClima()` (Open-Meteo) y mapa de OpenStreetMap |
| Acordeón, modal, carrusel | `nosotros`, `especies`, `index` (Bootstrap) |
| Almacenamiento local | Tema y letra (`semillas_prefs`), contacto (`semillas_contacto`), árboles adoptados (`semillas_arboles`) |
| CSS3 personalizado y animaciones | `css/style.css` (variables, `@keyframes`, reveal al hacer scroll) |
| Bootstrap 5 | CDN en todas las páginas |

## Funciones de `js/main.js`
`aplicarPrefs` (tema y letra), `iniciarReveal`, `iniciarContadores`, `iniciarClima`, `iniciarGaleria`, `iniciarFormulario`, `iniciarAdopcion`. Cada una revisa si sus elementos existen, por eso un solo archivo sirve para todas las páginas.

## Validación del formulario
Nombre ≥ 3 caracteres, correo válido, celular opcional (10 dígitos, empieza por 3), mensaje ≥ 10 caracteres y aceptar el tratamiento de datos. El envío se simula (sitio estático).
