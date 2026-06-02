// Abrir y cerrar los acordeones de forma simple
document.querySelectorAll('.practice-accordion').forEach(accordion => {
    const trigger = accordion.querySelector('.accordion-trigger');
    
    trigger.addEventListener('click', () => {
        // Si está abierto, lo cierra. Si está cerrado, lo abre
        if (accordion.hasAttribute('open')) {
            accordion.removeAttribute('open');
        } else {
            accordion.setAttribute('open', '');
        }
    });
});

// Scroll suave para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const seccion = document.querySelector(this.getAttribute('href'));
        if (seccion) {
            seccion.scrollIntoView({ behavior: 'smooth' });
        }
    });
});