function aplicarDesconto(preco, desconto) {
    const valorDesconto = desconto;
    const valorFinal = preco - valorDesconto;
    return { valorDesconto, valorFinal };
}

module.exports = aplicarDesconto;
