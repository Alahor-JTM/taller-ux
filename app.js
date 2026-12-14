document.getElementById("enviar").addEventListener("click", function () {
  console.log("enviado");
});

document.getElementById("borrar").addEventListener("click", function (evento) {
  evento.preventDefault();
  document.querySelectorAll("input").forEach(function (campo) {
    campo.value = "";
  });
});