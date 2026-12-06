# Versión simple: HTML + CSS + JavaScript

Abrí `index.html` con doble clic. No necesitás instalar paquetes ni ejecutar comandos.

## Archivos

- `index.html`: contenido de todas las secciones.
- `styles.css`: colores, tamaños, estilos y adaptación a pantallas chicas.
- `script.js`: menú, navegación, filtros del mapa y confirmación del formulario.
- `images/`: guardá acá tus fotos.

## Cómo poner una imagen

1. Copiá tu foto dentro de la carpeta `images` (por ejemplo, `images/abrigo.jpg`).
2. En `index.html`, buscá el texto del espacio que querés reemplazar, por ejemplo `PRENDA / DETALLE`.
3. Reemplazá el bloque `<div class="placeholder ..."> ... </div>` entero por esto:

   ```html
   <div class="placeholder has-image">
     <img src="images/abrigo.jpg" alt="Abrigo de invierno">
   </div>
   ```

   Cambiá `abrigo.jpg` por el nombre real de tu archivo. El texto `alt` describe la imagen.

Para ajustar cómo entra una foto en su marco, buscá `object-fit: cover` en `styles.css`. `cover` llena el espacio y recorta un poco; `contain` muestra la foto completa.

## Cambios rápidos

- Colores: al principio de `styles.css`, en `:root`.
- Tamaños y diseño: en `styles.css`, buscá el nombre de la sección, como `.hero`, `.about` o `.catalog`.
- Lugares del mapa: al principio de `script.js`, en la lista `puntos`.
- Textos de la página: en `index.html`.

El formulario es una demostración visual: muestra un mensaje de confirmación, pero todavía no envía los datos a un correo o servidor.
