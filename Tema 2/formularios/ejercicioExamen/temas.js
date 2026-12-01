const TEMAS = [
  "Cocina",
  "Futbol",
  "Salud",
  "Arte",
  "Sucesos",
  "Política",
  "Economía",
  "Música",
  "Cine",
  "Baloncesto",
  "Javascript",
  "Vinos",
  "Papiroflexia",
];

const nameLabel = document.getElementById("nombre");
const form = document.querySelector("form");
const subjects = document.getElementById("temasContainer");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Formulario enviado");
});

nameLabel.addEventListener("keyup", nameUpper);

function nameUpper() {
  const text = nameLabel.value;
  nameLabel.value = text.toUpperCase();
  checkLengt();
}

function checkLengt() {
  const value = nameLabel.value.length;
  if (value < 3) {
    nameLabel.setCustomValidity("Escriba minimo 3 caracteres");
  } else {
    nameLabel.setCustomValidity("");
  }
}

TEMAS.forEach((tema) => {
  const input = document.createElement("input");

  input.type = "checkbox";
  input.name = "tema[]";
  input.id = tema;
  input.value = tema;

  const newLabel = document.createElement("label");

  newLabel.htmlFor = tema;
  newLabel.textContent = tema;

  subjects.appendChild(input);
  subjects.appendChild(newLabel);
});

