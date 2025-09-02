// Prendas por categoría
const prendas = {
    chaquetas: [
        { src: 'img/CHAQUETA-unfinished-legacy-REBIRT-blanca-2-jpg.avif', hover: 'img/CHAQUETA-unfinished-legacy-REBIRT-blancajpg.avif', nombre: 'Chaqueta Unfinished Legacy Universal Varisty Negra' },
        { src: 'img/chaqueta-huf-contrast-nylon-negro-3.jpg', hover: 'img/chaqueta-huf-contrast-nylon-negro-2.jpg', nombre: 'Chaqueta HUF Contrast Nylon Negra' }
    ],
    polerones: [
        { src: 'poleron1.jpg', hover: 'poleron1-hover.jpg', nombre: 'Poleron 1' },
        { src: 'poleron2.jpg', hover: 'poleron2-hover.jpg', nombre: 'Poleron 2' }
    ],
    poleras: [
        { src: 'polera1.jpg', hover: 'polera1-hover.jpg', nombre: 'Polera 1' },
        { src: 'polera2.jpg', hover: 'polera2-hover.jpg', nombre: 'Polera 2' }
    ],
    pantalones: [
        { src: 'pantalon1.jpg', hover: 'pantalon1-hover.jpg', nombre: 'Pantalón 1' },
        { src: 'pantalon2.jpg', hover: 'pantalon2-hover.jpg', nombre: 'Pantalón 2' }
    ],
    zapatillas: [
        { src: 'zapatilla1.jpg', hover: 'zapatilla1-hover.jpg', nombre: 'Zapatilla 1' },
        { src: 'zapatilla2.jpg', hover: 'zapatilla2-hover.jpg', nombre: 'Zapatilla 2' }
    ],
    accesorios: [
        { src: 'accesorio1.jpg', hover: 'accesorio1-hover.jpg', nombre: 'Accesorio 1' },
        { src: 'accesorio2.jpg', hover: 'accesorio2-hover.jpg', nombre: 'Accesorio 2' }
    ]
};

// Índices de prendas visibles
let indices = {
    chaquetas: 0,
    polerones: 0,
    poleras: 0,
    pantalones: 0,
    zapatillas: 0,
    accesorios: 0
};

// Cambiar prenda por categoría
function cambiarPrenda(tipo, direccion) {
    const totalPrendas = prendas[tipo].length;
    indices[tipo] = (indices[tipo] + direccion + totalPrendas) % totalPrendas;

    const prendaActual = prendas[tipo][indices[tipo]];
    const contenedorPrenda = document.querySelector(`.outfit-row .item img[alt^="${tipo.charAt(0).toUpperCase() + tipo.slice(1)}"]`);
    const nombrePrenda = document.querySelector(`.outfit-row .item p[alt^="${tipo.charAt(0).toUpperCase() + tipo.slice(1)}"]`);

    // Cambiar imagen y nombre
    contenedorPrenda.src = prendaActual.src;
    contenedorPrenda.onmouseover = () => contenedorPrenda.src = prendaActual.hover;
    contenedorPrenda.onmouseout = () => contenedorPrenda.src = prendaActual.src;
    nombrePrenda.innerText = prendaActual.nombre;
}
