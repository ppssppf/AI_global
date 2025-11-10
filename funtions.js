async function mostrarDemo() {
    console.log("hola");
  const demo = document.getElementById('demo');
  demo.classList.remove('hidden');
  demo.textContent = 
`<!-- Ejemplo generado por IA -->
<!DOCTYPE html>
<html>
  <head>
    <title>Mi primera página generada por IA</title>
  </head>
  <body>
    <h1>¡Hola, mundo!</h1>
    <p>Este código fue generado automáticamente a partir de una descripción simple.</p>
  </body>
</html>`;
}