// Datos que se mostrarán en la lista
const datos = [
    "Este sitio es solo para mostrar información.",
    "Está hecho con HTML, CSS y JavaScript.",
    "Puedes modificarlo fácilmente.",
    "Funciona perfecto en GitHub Pages."
];

// Obtenemos la lista del HTML
const listaInfo = document.getElementById("lista-info");

// Recorremos el array y agregamos elementos <li>
datos.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    listaInfo.appendChild(li);
});
