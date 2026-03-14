function showNotification(mensaje) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; bottom: 20px; right: 20px;
        background: var(--primary); color: white;
        padding: 15px 25px; border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000; transition: opacity 0.5s;
    `;
    notification.textContent = mensaje;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Ejemplo de uso:
// showNotification("⚽ ¡Nuevo entrenamiento programado para el lunes!");