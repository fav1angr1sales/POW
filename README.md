# 🌿 Amazonía Viva Putumayo

Sitio web empresarial de una ONG ficticia de Mocoa, Putumayo, dedicada a la conservación y el ecoturismo comunitario.
Proyecto ABP de la unidad **Programación Orientada a la Web** (Tecnología en Desarrollo de Software, Uniputumayo). Docente: Ing. Nathaly Silva.

> La organización, las personas, los precios y los datos de contacto son **ficticios** y se usan solo con fines académicos.

## Tecnologías

HTML5 semántico · CSS3 (variables, animaciones, mobile-first) · JavaScript (ES6) · Bootstrap 5.3 (CDN)
API externa: [Open-Meteo](https://open-meteo.com) (clima) y [OpenStreetMap](https://www.openstreetmap.org) (mapa embebido).

## Estructura

```
amazonia-viva/
├── index.html
├── nosotros.html
├── proyectos.html
├── galeria.html
├── contacto.html
├── css/style.css
├── js/main.js
├── README.md
├── DOCUMENTACION_TECNICA.md
└── MANUAL_USUARIO.md
```

## Cómo ejecutarlo en local

No requiere instalación. Opciones:

1. Abrir `index.html` con doble clic en el navegador, o
2. Con VS Code: instalar la extensión **Live Server** → clic derecho en `index.html` → *Open with Live Server*.

Se necesita internet para cargar Bootstrap (CDN), el clima y el mapa.

## Cómo desplegarlo (sitio en línea)

Es un sitio estático, así que cualquiera de estas opciones gratuitas sirve. Ninguna exige usar Git.

### Opción A: Netlify Drop (la más rápida)
1. Entrar a <https://app.netlify.com/drop> y crear una cuenta gratuita.
2. Arrastrar la carpeta `amazonia-viva` completa a la zona indicada.
3. Netlify entrega una URL pública (por ejemplo `https://nombre-aleatorio.netlify.app`).
4. En *Site settings → Change site name* se puede poner un nombre como `amazonia-viva-putumayo`.

### Opción B: Cloudflare Pages / Vercel
1. Crear cuenta y elegir *Create project → Upload assets* (Cloudflare Pages) o importar la carpeta (Vercel).
2. Subir la carpeta `amazonia-viva`.
3. Copiar la URL pública que se genera.

### Después de desplegar
- Abrir la URL desde el celular y verificar las 5 páginas.
- Comprobar que cargan el clima y el mapa.
- Pegar la URL en el informe de entrega.

## Autores

Equipo de 4–5 estudiantes (completar con los nombres del grupo).

## Autores y despliegue
- Integrantes: Damian Burbano y Favian Grisales (github.com/fav1angr1sales)
- Repositorio: https://github.com/fav1angr1sales/POW.git
- Sitio en línea: https://amazonia-viva-eta.vercel.app