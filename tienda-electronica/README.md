# Tienda de Electrónica - React + Tailwind (Vite)

Proyecto preparado con TailwindCSS para la versión visual mejorada enfocada en electrónica.

## Pasos para abrir en Visual Studio Code

1. Descargar y descomprimir el archivo `tienda-electronica.zip`.
2. Abrir la carpeta `tienda-electronica` en VS Code.
3. En una terminal dentro de la carpeta, ejecutar:
   ```bash
   npm install
   ```
4. Generar el CSS de Tailwind (en otra terminal puedes ejecutar en modo watch mientras desarrollas):
   ```bash
   npx tailwindcss -i ./src/input.css -o ./src/index.css --watch
   ```
   O generar una vez con:
   ```bash
   npx tailwindcss -i ./src/input.css -o ./src/index.css --minify
   ```
5. Ejecutar la app:
   ```bash
   npm run dev
   ```
6. Abrir la URL que muestre Vite (por defecto http://localhost:5173).

## Notas
- Las imágenes usan URLs públicas de Unsplash; si tienes problemas de carga, reemplázalas por placeholders locales.
- Proyecto listo para presentar: header, home, detalle y carrito con estado en contexto.
