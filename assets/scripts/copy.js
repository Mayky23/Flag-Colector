// Botones para copiar los comandos de los write-ups.
window.copyToClipboard = async (button) => {
    // innerText respeta los saltos de línea de <br>; textContent los juntaba en una sola línea.
    const text = button.parentElement.querySelector('code').innerText;
    const icon = button.querySelector('i');

    try {
        await navigator.clipboard.writeText(text);
        icon.className = 'fas fa-check';
        button.style.color = '#00ff00';
    } catch (error) {
        console.error('Error al copiar:', error);
        icon.className = 'fas fa-times';
        button.style.color = '#ff5252';
    }

    window.clearTimeout(button.resetTimer);
    button.resetTimer = window.setTimeout(() => {
        icon.className = 'far fa-copy';
        button.style.color = '';
    }, 2000);
};

document.querySelectorAll('.copy-btn').forEach((button) => {
    button.title = 'Copiar comando';
    button.setAttribute('aria-label', 'Copiar comando');
});
