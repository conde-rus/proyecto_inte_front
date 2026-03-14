// Añade un <input id="playerSearch"> en tu HTML antes de la tabla
const searchInput = document.getElementById('playerSearch');
const tableRows = document.querySelectorAll('#roster tbody tr');

searchInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    
    tableRows.forEach(row => {
        const playerName = row.cells[1].textContent.toLowerCase();
        const position = row.cells[2].textContent.toLowerCase();
        
        if (playerName.includes(text) || position.includes(text)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});