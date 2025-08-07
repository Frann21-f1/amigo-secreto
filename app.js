// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const amigos= [];

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  //Validamos entrada
 if (nombre === "") {
  alert("Por favor, inserte un nombre")
  return;
 }

 // Agrego el array 
 amigos.push(nombre);

 // Limpiar campo
 input.value = "";

 // Para mostrar lista actualizada

 mostrarAmigos();
}

function mostrarAmigos() {
 const lista = document.getElementById("listaAmigos");
 lista.innerHTML = "";

 // Para limpiar la lista anterior

 for (let i = 0; i < amigos.length; i++) {
  lista.innerHTML += `<li>${amigos[i]}</li>`}
}
 
 //Funcion para sortear


function sortearAmigo() {
 if (amigos.length === 0) {
  alert("No hay amigos en la lista.");
  return;
 }
  const indice = Math.floor(Math.random()* amigos.length);
  const amigoSeleccionado = amigos[indice];
  
  console.log(amigoSeleccionado);

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>${amigoSeleccionado}</li>`;


}
 

