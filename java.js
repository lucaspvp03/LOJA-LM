function abrirCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'flex';
}

function fecharCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'none';
}

// Fecha o modal se clicar fora dele
window.onclick = function(event) {
    let modal = document.getElementById('modal-carrinho');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}