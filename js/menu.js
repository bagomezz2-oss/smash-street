// Menú hamburguesa para móvil.
// Si el JavaScript no carga, el menú se queda siempre visible (no se pierde la navegación).
document.documentElement.classList.add('js');

const botonMenu = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu-principal');

botonMenu.addEventListener('click', () => {
    const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
    botonMenu.setAttribute('aria-expanded', String(!abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Abrir menú' : 'Cerrar menú');
    menu.classList.toggle('abierto', !abierto);
});

// Cerrar con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
        botonMenu.click();
        botonMenu.focus();
    }
});
