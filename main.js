// JOGO DE ADIVINHAÇÃO - JOGATINA
const numeroSecreto = 88; 

        const historico = [];

        for (let tentativa = 1; tentativa <= 10; tentativa++) {
            const palpite = Number(prompt(`Tentativa ${tentativa}: digite aqui qualquer número de 1 a 100`));

            if (isNaN(palpite)) {
                alert("Por favor, digite um número válido!");
                tentativa--; 
                continue;
            }

            historico.push(palpite);

  if (palpite === numeroSecreto) {
    console.log("Essa foi melhor que cuscuz com charque! PARABÉNS, você acertou!");
    break;
  } else if (palpite < numeroSecreto) {
    console.log("Dica da Geysinha: Esse número é MENOR que o número secreto.");
  } else {
    console.log("Dica da Geysinha: Esse número é MAIOR que o número secreto.");
  }

  if (tentativa === 10) {
    console.log(`Gota Serena! Não acredito que você não acertou o número secreto... Oxe! mas não fique morgado, VEJA AGORA O NÚMERO SECRETO: ${numeroSecreto}.`);
  }
}
console.log("Histórico de Jogadas:", historico);