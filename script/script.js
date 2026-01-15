const quantidadeInput = document.getElementById("quantidade");
const precoInput = document.getElementById("preco");
const totalInput = document.getElementById("total");
const totalCard = document.getElementById("totalCard");

//const = utilizado para declarar variaveis que não serão alteradas
// usamos o DOM para pegar os elementos do HTML junto com const

function calcularTotal() {
    let quantidade = parseInt(quantidadeInput.value);
    let preco = parseFloat(precoInput.value.replace(",","."));
    let resultado = quantidade * preco;
    let resultadoFormatado = resultado.toFixed(2).replace(".",",");

    totalInput.value = resultadoFormatado;
    totalCard.textContent = resultadoFormatado;
}

quantidadeInput.addEventListener("input", calcularTotal);
precoInput.addEventListener("input", calcularTotal);