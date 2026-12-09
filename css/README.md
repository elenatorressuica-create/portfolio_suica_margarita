# Portfolio de Margarita Suica

Sitio estático hecho con HTML5, CSS3 y JavaScript, sin frameworks ni backend. Las fotografías del proyecto vienen de las carpetas disponibles en el espacio de trabajo; los originales se conservaron y se generaron versiones web optimizadas dentro de `fotografias/`.

## Estructura

```text
portfolio-margarita/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── fotografias/
│   ├── archivo-visual/
│   ├── artes/
│   ├── bebe/
│   ├── bautismo/
│   └── quince/
└── README.md
```

## Abrir en Visual Studio Code

1. Abrí Visual Studio Code.
2. Elegí **Archivo → Abrir carpeta...**.
3. Seleccioná la carpeta `portfolio-margarita`.

## Visualizar localmente

- Abrí `index.html` en un navegador; no se necesita instalar nada.
- También podés usar la vista previa de un servidor estático local de Visual Studio Code. El sitio no requiere compilación.

## Incorporar fotografías

1. Copiá la fotografía optimizada a la carpeta correspondiente dentro de `fotografias/`. Usá nombres simples, por ejemplo `retrato-nuevo.jpg`.
2. En `index.html`, duplicá un bloque `<figure class="gallery-item" ...>` de la galería.
3. Actualizá `data-category`, la ruta del `<img src>`, su texto alternativo, la etiqueta `aria-label` del botón y el pie de foto.
4. Si sumás una categoría, añadí un filtro con el mismo valor en `data-filter`.

Las versiones incluidas se redujeron a un máximo de 1800 px y se guardaron como JPEG de calidad 84. Para otras fotos, exportá una copia web de tamaño similar y mantené los originales aparte. La galería usa carga diferida para no descargar todas las imágenes de entrada.

## Modificar textos, diseño e imágenes

- Los textos, enlaces y estructura de secciones están en `index.html`.
- Los colores principales están al comienzo de `css/styles.css`, en las variables `--paper`, `--ink`, `--terracotta`, `--olive` y `--white`.
- Las fuentes se cargan desde Google Fonts; sus alternativas locales están definidas en las variables `--serif`, `--sans` y `--mono` del CSS.
- Para cambiar la imagen de portada, reemplazá el `src` y el `alt` de la imagen con clase `hero-visual`.
- Las tarjetas de Calcuta, Cine de la Rural y Festival del Locro son espacios editables: completá su información cuando tengas los datos definitivos.
- Los enlaces de Instagram y Facebook apuntan a las páginas generales de esas redes. Reemplazá sus URL por los perfiles correctos antes de publicar.

## Publicar gratis

### GitHub Pages

1. Creá un repositorio en GitHub y subí el contenido de `portfolio-margarita`.
2. En el repositorio, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, seleccioná la rama principal y la carpeta `/ (root)`.
4. Guardá los cambios y esperá a que GitHub muestre la URL publicada.

### Netlify

1. Iniciá sesión en Netlify y elegí **Add new site → Deploy manually**.
2. Arrastrá la carpeta `portfolio-margarita` al área de publicación, o conectá el repositorio.
3. No configures un comando de build ni una carpeta de salida: es un sitio estático listo para publicar.

## Formulario

El formulario realiza validación básica en el navegador y muestra un estado, pero no envía ni almacena mensajes porque el proyecto no tiene backend ni dirección de correo configurada. Para recibir consultas, conectalo a un servicio de formularios estáticos o agregá un mecanismo de envío apropiado antes de publicar.

## Guía breve para la defensa oral

- **`index.html`:** estructura semántica y contenido. `header`, `nav`, `main`, `section`, `article`, `figure`, `form` y `footer` organizan las áreas de la página.
- **`css/styles.css`:** paleta, tipografías, jerarquía, espacios, estados hover, animaciones y reglas adaptables a distintas pantallas. Las variables CSS permiten cambiar la identidad visual desde un solo lugar.
- **`js/script.js`:** menú móvil, filtros, visor de fotos, validación del formulario y aparición progresiva de contenidos.
- **Galería:** cada fotografía está en una figura con categoría, texto alternativo, pie de foto y botón accesible. Los filtros muestran u ocultan las figuras; el visor abre la imagen seleccionada y permite avanzar, retroceder o cerrar.
- **Responsive:** la composición pasa de dos columnas a una en pantallas pequeñas; la galería cambia de tres columnas a dos, y el menú se convierte en un desplegable.
- **Decisiones visuales:** beige como base editorial, carbón para contraste, terracota para acentos y oliva para equilibrar. Playfair Display aporta carácter editorial; DM Sans prioriza lectura y DM Mono identifica datos pequeños. El espacio en blanco y los recortes variables dan protagonismo a las fotografías.
- **Fotografías:** se mantuvieron las carpetas de origen como categorías. `ISCC` no se clasificó por tema porque su nombre no permite confirmarlo; aparece como “Archivo visual”. Las tarjetas no atribuyen fotos a los proyectos propuestos.
- **Publicación:** al ser HTML, CSS, JavaScript e imágenes estáticos, puede subirse directamente a GitHub Pages o Netlify sin servidor propio.

### Modificaciones posibles durante la defensa

- Cambiar colores: editar las variables CSS `--paper`, `--ink`, `--terracotta` y `--olive`.
- Cambiar tipografías: modificar el enlace de Google Fonts del `<head>` y las variables de fuentes del CSS.
- Reemplazar una foto: cambiar `src` y `alt` en su `<img>` y colocar el archivo nuevo bajo `fotografias/`.
- Ajustar tamaños: modificar `font-size`, `max-width` o `aspect-ratio` en la regla CSS del elemento.
- Cambiar márgenes y espacios: editar `--page-gutter`, `gap` o `padding` de la sección correspondiente.
- Editar presentación y proyectos: actualizar el texto dentro del elemento correspondiente en `index.html`.
- Añadir categoría: agregar un botón de filtro y reutilizar el valor correspondiente en `data-filter` y `data-category`.
- Habilitar envío real: conectar un servicio de formularios y reemplazar el mensaje informativo del formulario según la integración elegida.
