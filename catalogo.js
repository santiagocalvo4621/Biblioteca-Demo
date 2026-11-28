const documentos = [
  {
    titulo:"Inteligencia artificial en la educación",
    autor:"Autor propio",
    año: 2024,
    descripcion:"Analiza cómo la inteligencia artificial puede contribuir al rendimiento académico sin reemplazar el esfuerzo personal ni la capacidad de razonamiento de los estudiantes.",
    enlace:"libros/libro1.pdf",
    portada:"portadas/portada1.png",
  },
{
  titulo: "Inteligencia artificial y el futuro del trabajo",
    autor:"Elaboracion propia",
    año: 2026,
    descripcion:"Muestra que esta tecnología genera nuevas oportunidades laborales, pero también plantea desafíos relacionados con la preparación de los trabajadores, la adaptación profesional y los cambios en el mercado laboral.",
    enlace:"libros/libro2.pdf",
    portada:"portadas/portada2.png",
}

];

const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");

// Creamos y añadimos las tarjetas
documentos.forEach(doc => {
  const card = document.createElement("div");
  card.className = "documento";
  card.innerHTML = ` <img src="${doc.portada}" alt="Portada de ${doc.titulo}" class="portada" />
    <h3>${doc.titulo}</h3>
    <p><strong>Autor :</strong> ${doc.autor}</p>
    <p><strong>Año :</strong> ${doc.año}</p>
    <p><strong>Descripción :</strong> 
    <br>
    ${doc.descripcion}</p>
    <a href="${doc.enlace}" target="_blank">Ver documento</a>`;
  // Guardamos solo título, autor y año como texto de búsqueda
  card.dataset.busqueda = `${doc.titulo} ${doc.autor} ${doc.año}`.toLowerCase();
  catalogo.appendChild(card);
});

// Escucha lo que escribes
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  const tarjetas = catalogo.querySelectorAll(".documento");

  tarjetas.forEach(card => {
    const contenido = card.dataset.busqueda;
    if (contenido.includes(texto)) {
      card.style.display = ""; // mostrar
    } else {
      card.style.display = "none"; // ocultar
    }
  });
});


