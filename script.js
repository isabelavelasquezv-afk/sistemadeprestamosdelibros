// Array de libros (se guarda en localStorage)
let libros = JSON.parse(localStorage.getItem("libros")) || [];

// Guardar datos en localStorage
function guardarDatos() {
    localStorage.setItem("libros", JSON.stringify(libros));
    mostrarLibros();
}

// Agregar un libro nuevo
function agregarLibro() {
    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const codigo = document.getElementById("codigo").value.trim();

    if (!titulo || !autor || !codigo) {
        alert("Por favor llena todos los campos.");
        return;
    }

    // Verificar si el código ya existe
    if (libros.find(l => l.codigo === codigo)) {
        alert("Ya existe un libro con ese código.");
        return;
    }

    const nuevoLibro = {
        codigo,
        titulo,
        autor,
        estado: "Disponible",
        usuario: ""
    };

    libros.push(nuevoLibro);
    guardarDatos();

    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("codigo").value = "";
}

// Mostrar la lista de libros
function mostrarLibros() {
    const tbody = document.querySelector("#tablaLibros tbody");
    tbody.innerHTML = "";

    if (libros.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty">No hay libros registrados</td></tr>';
        return;
    }

    libros.forEach((libro) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
      <td>${libro.codigo}</td>
      <td>${libro.titulo}</td>
      <td>${libro.autor}</td>
      <td>${libro.estado}</td>
      <td>
        ${libro.estado === "Disponible"
                ? `<button onclick="prestarLibro('${libro.codigo}')">Prestar</button>`
                : `<button onclick="devolverLibro('${libro.codigo}')">Devolver</button>`}
      </td>
    `;
        tbody.appendChild(fila);
    });
}

// Prestar un libro
function prestarLibro(codigo = null) {
    if (!codigo) codigo = document.getElementById("codigoPrestamo").value.trim();
    const usuario = document.getElementById("usuario").value.trim();

    if (!codigo || !usuario) {
        alert("Por favor ingresa el código del libro y el nombre del estudiante.");
        return;
    }

    const libro = libros.find(l => l.codigo === codigo);
    if (!libro) {
        alert("No se encontró el libro.");
        return;
    }

    if (libro.estado === "Prestado") {
        alert("Este libro ya está prestado.");
        return;
    }

    libro.estado = "Prestado";
    libro.usuario = usuario;
    guardarDatos();

    document.getElementById("codigoPrestamo").value = "";
    document.getElementById("usuario").value = "";
}

// Devolver un libro
function devolverLibro(codigo) {
    const libro = libros.find(l => l.codigo === codigo);
    libro.estado = "Disponible";
    libro.usuario = "";
    guardarDatos();
}

// Mostrar datos al cargar
mostrarLibros();
