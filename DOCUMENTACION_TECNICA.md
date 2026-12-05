# Documentación técnica — Amazonía Viva Putumayo

## 1. Descripción
Sitio web estático, responsivo y de 5 páginas para una ONG ficticia de Mocoa. Está pensado para celulares primero (*mobile-first*) y se adapta a tabletas y computadores.

## 2. Tecnologías y por qué se eligieron
| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | Estilos propios, variables, animaciones, tema oscuro |
| Bootstrap 5.3 | Rejilla, navbar, carrusel, acordeón, modales, formularios, tablas |
| JavaScript ES6 | Interactividad, validación, consumo de API, localStorage |
| Open-Meteo | API de clima gratuita y sin llave |
| OpenStreetMap | Mapa embebido con `iframe` |

## 3. Mapa del sitio
| Página | Contenido principal |
|---|---|
| `index.html` | Portada, contadores animados, carrusel, clima de Mocoa, valores |
| `nosotros.html` | Misión, visión, línea de tiempo, equipo, acordeón de preguntas frecuentes |
| `proyectos.html` | Tarjetas de proyectos, modal de detalle, tabla de rutas |
| `galeria.html` | Galería con filtros por categoría y modal |
| `contacto.html` | Formulario con validación, datos de contacto y mapa |

La barra de navegación es igual en las cinco páginas; la página actual se marca con la clase `active`.

## 4. Requisitos del enunciado y dónde se cumplen
| Requisito | Implementación |
|---|---|
| Mínimo 5 páginas interconectadas | 5 archivos HTML enlazados por navbar y footer |
| Navegación consistente | Mismo navbar y footer en todas las páginas |
| Mobile-first | CSS base para celular y `@media (min-width: 768px / 992px)` |
| HTML5 semántico | Etiquetas semánticas, `lang="es"`, `aria-*`, jerarquía de títulos |
| Formulario con validación | `iniciarFormulario()` en `main.js` |
| Galería interactiva | `iniciarGaleria()`: filtros + modal |
| API externa | `iniciarClima()` con `fetch` a Open-Meteo; mapa de OpenStreetMap |
| Acordeones, modales, carruseles | Bootstrap en `nosotros`, `proyectos`, `galeria`, `index` |
| Almacenamiento local | `localStorage`: tema, tamaño de letra, nombre y correo del formulario |
| CSS3 personalizado | `css/style.css` |
| Bootstrap 5 | CDN en todas las páginas |
| Animaciones CSS | `@keyframes aparecer`, `flotar`, transiciones, efecto *reveal* al hacer scroll |
| Diseño coherente | Paleta verde/amarillo definida con variables CSS |

## 5. CSS (`css/style.css`)
- **Variables** en `:root` para colores; el tema oscuro las redefine con `[data-theme="dark"]`.
- **Animaciones**: `aparecer` (entrada del hero), `flotar` (íconos), `.reveal` (aparición al hacer scroll), subrayado animado del menú, elevación de tarjetas.
- **Accesibilidad**: `prefers-reduced-motion` desactiva animaciones para quien lo prefiera.

## 6. JavaScript (`js/main.js`)
| Función | Qué hace |
|---|---|
| `leerPrefs` / `guardarPrefs` / `aplicarPrefs` | Guardan y aplican tema y tamaño de letra en `localStorage` (clave `amazoniaViva_prefs`) |
| `cambiarLetra(delta)` | Cambia el tamaño de letra entre 80 % y 130 % |
| `iniciarReveal()` | `IntersectionObserver` para animar secciones al aparecer |
| `iniciarContadores()` | Cuenta animada hasta el valor de `data-meta` |
| `iniciarClima()` | Pide el clima actual a Open-Meteo (lat 1.1478, lon -76.6469) y lo muestra; si falla muestra un mensaje |
| `iniciarGaleria()` | Filtra por `data-categoria` y llena el modal con `data-*` |
| `iniciarFormulario()` | Valida en tiempo real y al enviar; guarda nombre y correo en `localStorage` (clave `amazoniaViva_contacto`) |

Cada función revisa si los elementos existen antes de actuar, por eso un solo archivo sirve para todas las páginas.

### Reglas de validación del formulario
- Nombre: mínimo 3 caracteres.
- Correo: formato `algo@dominio.ext`.
- Celular (opcional): 10 dígitos y empieza por 3.
- Mensaje: mínimo 10 y máximo 500 caracteres.
- Debe aceptarse el tratamiento de datos.

> Como el sitio es estático, el envío del formulario se **simula**. Para enviarlo de verdad se podría conectar un servicio como Formspree o Netlify Forms.

## 7. API externa
```
GET https://api.open-meteo.com/v1/forecast
    ?latitude=1.1478&longitude=-76.6469
    &current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code
    &timezone=America/Bogota
```
Respuesta usada: `current.temperature_2m`, `relative_humidity_2m`, `wind_speed_10m`, `weather_code` (se traduce a texto con emojis).

## 8. Limitaciones conocidas y mejoras futuras
- Las imágenes de la galería son bloques de color con emojis; se pueden cambiar por fotos reales (carpeta `img/` y etiquetas `<img>` con `alt`).
- El formulario no envía correos reales.
- Mejoras: modo multilenguaje, reserva en línea de rutas, buscador, optimización con imágenes WebP.

## 9. Pruebas realizadas (lista de verificación)
- [ ] Las 5 páginas abren y los enlaces funcionan
- [ ] Se ve bien en 360 px, 768 px y 1200 px de ancho
- [ ] El formulario muestra errores y acepta datos válidos
- [ ] Los filtros y el modal de la galería funcionan
- [ ] El clima carga con internet y muestra mensaje sin internet
- [ ] El tema oscuro y el tamaño de letra se mantienen al cambiar de página

## Autores y despliegue
- Integrantes: Damian Burbano y Favian Grisales (github.com/fav1angr1sales)
- Repositorio: https://github.com/fav1angr1sales/POW.git
- Sitio en línea: https://amazonia-viva-eta.vercel.app