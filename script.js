const pantalla = document.getElementById("pantalla");

// Agregar números y operadores
function agregar(valor) {
  pantalla.value += valor;
}

// Limpiar pantalla
function limpiar() {
  pantalla.value = "";
}

// Borrar último carácter
function borrar() {
  pantalla.value = pantalla.value.slice(0, -1);
}

// Calcular resultado
function calcular() {
  try {
    pantalla.value = eval(pantalla.value);
  } catch {
    pantalla.value = "Error";
  }
}