document.getElementById('mostrarCuriosidade').addEventListener('click', function () {
    const curiosidade = document.getElementById('curiosidadeTexto');

    if (curiosidade.style.display === 'none') {
        curiosidade.style.display = 'block';
        this.textContent = 'Esconder Curiosidade';
    } else {
        curiosidade.style.display = 'none';
        this.textContent = 'Mostrar Curiosidade';
    }
});