function calcular(operacao) {
    const input1 = document.getElementById('num1').value;
    const input2 = document.getElementById('num2').value;
    const displayResultado = document.getElementById('resultado');


    if (input1.trim() === "" || input2.trim() === "") {
        alert("Erro: Preencha ambos os campos");
        return;
    }

    const n1 = parseFloat(input1.replace(',', '.'));
    const n2 = parseFloat(input2.replace(',', '.'));

    if (isNaN(n1) || isNaN(n2)) {
        alert("Erro: Digite apenas números válidos");
        return;
    }

    let resultado;

    switch (operacao) {
        case 'soma':
            resultado = n1 + n2;
            break;
        case 'subtracao':
            resultado = n1 - n2;
            break;
        case 'multiplicacao':
            resultado = n1 * n2;
            break;
        case 'divisao':
            if (n2 === 0) {
                alert("Erro: Não é possível dividir por zero");
                return;
            }
            resultado = n1 / n2;
            break;
        default:
            resultado = "Operação inválida";
    }

    displayResultado.innerText = resultado;
}