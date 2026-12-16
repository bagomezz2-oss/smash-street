# 🍔 Smash Street

Web de **Smash Street**, una hamburguesería ficticia de estilo urbano en Barcelona. Fue mi práctica final de HTML5 y CSS3: cuatro páginas maquetadas a mano, sin frameworks, con estética de cartel callejero (rotulador, pegatinas, post-its y colores fuertes).

![Vista de la web en escritorio y en móvil](docs/captura.webp)

## 🔗 Demo

👉 [Ver la web en vivo](https://bagomezz2-oss.github.io/smash-street/)

## 📄 Páginas

| Página | Qué incluye |
| --- | --- |
| **Inicio** | Hero con imagen, cinta animada, productos destacados, menú semanal en tabla y newsletter |
| **Producto** | Ficha de la Bacon Riot con selector de tamaño, extras, cantidad, complementos y opiniones |
| **Contacto** | Datos de contacto, horario, formulario validado y mapa |
| **Trabaja con nosotros** | Formulario de candidatura completo, con casi todos los tipos de `input` de HTML5 |

## 🛠️ Tecnologías

- **HTML5 semántico**: `header`, `nav`, `main`, `section`, `article`, `figure`, `address`, `time`, `data`…
- **CSS3**: Grid, Flexbox, animaciones con `@keyframes`, transformaciones y media queries (diseño *responsive*)
- **JavaScript** (mínimo): botón del menú hamburguesa en móvil
- Google Fonts (Anton, Permanent Marker, Work Sans) y Font Awesome para los iconos

## ✨ Puntos destacados

- **Responsive** en tres tamaños: escritorio, tablet (≤ 1024 px) y móvil (≤ 768 px / ≤ 480 px)
- **Accesibilidad**: textos alternativos en las imágenes, `aria-label` en los enlaces con icono, tablas con `caption` y `scope`, formularios con `label` asociados y textos ocultos para lectores de pantalla
- **Formularios con validación nativa**: `required`, `pattern`, `min`/`max`, `maxlength`, `accept`…
- **Menú desplegable** de la carta, que funciona con ratón y con teclado (`:focus-within`)
- **Imágenes en WebP**, con `loading="lazy"` y dimensiones fijas para evitar saltos de contenido

## 📁 Estructura

```
smash-street/
├── index.html
├── producto.html
├── contacto.html
├── trabajar.html
├── css/
│   ├── reset.css
│   ├── main.css
│   └── media-queries.css
├── js/
│   └── menu.js
├── img/
└── docs/          ← captura para este README
```

## ▶️ Cómo verla en local

No hace falta instalar nada: descarga el repositorio y abre `index.html` en el navegador.

## 👤 Autor

**Brayan A. Gomez Zapata** · [LinkedIn](https://www.linkedin.com/in/brayan-gomez-zapata-142099133) · [GitHub](https://github.com/bagomezz2-oss)

> Proyecto formativo. Smash Street es un negocio ficticio: los productos, precios y opiniones son de ejemplo.
