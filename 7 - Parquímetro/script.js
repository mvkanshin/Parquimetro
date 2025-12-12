class Parquimetro {
    constructor(valorFinal) {
        this.valor = valorFinal;
    }

    validarValor() {
        return this.valor >= 1;
        }

    validarTempo(){
        if (this.valor >= 3) {
            return "120 minutos.";
        }
        else if (this.valor >= 1.75) {
            return "60 minutos.";
        }
        else if (this.valor >= 1) {
            return "30 minutos.";
        }
        else {
            return "Valor insuficiente.";
        }
    }

    calcularTroco() {
        let custo;

        if (this.valor >= 3) custo = 3;
        else if (this.valor >= 1.75) custo = 1.75;
        else if (this.valor >= 1) custo = 1;
        else return "Sem troco - Valor Insuficiente";

        let troco = this.valor - custo;
        return troco.toFixed(2);
    }
}

window.onload = function() {
    const botao = document.querySelector("button"); 

    botao.addEventListener("click", function() {

        const valorDigitado = parseFloat(document.getElementById("valor").value);

        const parq = new Parquimetro(valorDigitado);

        if (!parq.validarValor()) {
            document.getElementById("valorFinal").textContent = "Valor Inserido: R$ " + valorDigitado.toFixed(2);
            document.getElementById("tempoFinal").textContent = "Tempo total: Valor insuficiente";
            document.getElementById("trocoFinal").textContent = "Troco total: ---";
            return;
        }

        document.getElementById("valorFinal").textContent = "Valor Inserido: R$ " + parq.valor.toFixed(2);

        document.getElementById("tempoFinal").textContent = "Tempo total: " + parq.validarTempo();

        document.getElementById("trocoFinal").textContent = "Troco total: R$" + parq.calcularTroco();
    })
}