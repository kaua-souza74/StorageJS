
const body = document.body;
function aplicarTema(tema) {
  body.className = tema;
  localStorage.setItem("tema", tema);
}
if (document.getElementById("temaClaro") && document.getElementById("temaEscuro")) {
  document.getElementById("temaClaro").onclick = () => aplicarTema("claro");
  document.getElementById("temaEscuro").onclick = () => aplicarTema("escuro");
  aplicarTema(localStorage.getItem("tema") || "claro");
}
