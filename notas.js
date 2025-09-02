// Filtrar prendas por tipo
function filtrarPrendas() {
    const filtro = document.getElementById('filtro-tipo').value.toLowerCase();
    const prendas = document.getElementsByClassName('prenda');

    Array.from(prendas).forEach(prenda => {
        const tipoPrenda = prenda.getAttribute('data-tipo').toLowerCase();
        
        if (filtro === 'todos' || tipoPrenda === filtro) {
            prenda.style.display = 'block';
        } else {
            prenda.style.display = 'none';
        }
    });
}

// Filtrar prendas por búsqueda
function buscarPrendas() {
    const busqueda = document.getElementById('buscar-prenda').value.toLowerCase();
    const prendas = document.getElementsByClassName('prenda');

    Array.from(prendas).forEach(prenda => {
        const nombrePrenda = prenda.querySelector('.nombre-prenda').innerText.toLowerCase();
        
        if (nombrePrenda.includes(busqueda)) {
            prenda.style.display = 'block';
        } else {
            prenda.style.display = 'none';
        }
    });
}

// Ordenar prendas por nombre o precio
function ordenarPrendas(criterio) {
    const prendasArray = Array.from(document.getElementsByClassName('prenda'));
    const catalogo = document.querySelector('.catalogo');

    prendasArray.sort((a, b) => {
        const nombreA = a.querySelector('.nombre-prenda').innerText.toLowerCase();
        const nombreB = b.querySelector('.nombre-prenda').innerText.toLowerCase();
        const precioA = parseFloat(a.querySelector('.precio-prenda').innerText.replace('$', '').replace(',', ''));
        const precioB = parseFloat(b.querySelector('.precio-prenda').innerText.replace('$', '').replace(',', ''));

        if (criterio === 'nombre') {
            return nombreA.localeCompare(nombreB);
        } else if (criterio === 'precio-asc') {
            return precioA - precioB;
        } else if (criterio === 'precio-desc') {
            return precioB - precioA;
        }
    });

    // Limpiar el catálogo y añadir las prendas en el nuevo orden
    catalogo.innerHTML = '';
    prendasArray.forEach(prenda => catalogo.appendChild(prenda));
}

// Event listener for orden
document.getElementById('orden').addEventListener('change', function() {
    const orden = this.value;
    ordenarPrendas(orden);
});

// Event listener for filtro
document.getElementById('filtro-tipo').addEventListener('change', function() {
    filtrarPrendas();
});

// Event listener for búsqueda en tiempo real
document.getElementById('buscar-prenda').addEventListener('input', function() {
    buscarPrendas();
});

// Cambiar imagen al pasar el ratón
function cambiarImagen(elemento, nuevaImagen) {
    elemento.src = nuevaImagen;
}

// Ordenar por defecto alfabéticamente cuando el documento se carga
document.addEventListener('DOMContentLoaded', function() {
    ordenarPrendas('nombre');
});
