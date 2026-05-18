document.querySelectorAll('.week-card').forEach(card => {
    const header = card.querySelector('.card-header');
    
    header.addEventListener('click', () => {
        const isAlreadyActive = card.classList.contains('active');
        
        // Cierra cualquier otra tarjeta abierta de forma elegante
        document.querySelectorAll('.week-card').forEach(otherCard => {
            otherCard.classList.remove('active');
        });
        
        // Abre la seleccionada si no estaba activa
        if (!isAlreadyActive) {
            card.classList.add('active');
        }
    });
});