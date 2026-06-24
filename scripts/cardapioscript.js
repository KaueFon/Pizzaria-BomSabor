//pop-up de adicionar pizza
const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const popup = document.getElementById('popup-notificacao');

function mostrarPopup() {

    popup.classList.add('mostrar');

    setTimeout(() => {
        popup.classList.remove('mostrar');
    }, 3000);
}

botoesAdicionar.forEach(botao => {
    botao.addEventListener('click', () => {
        mostrarPopup();
    });
});