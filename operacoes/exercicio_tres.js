async function exercicio_tres(peso, altura) {
  peso = parseFloat(peso);
  altura = parseFloat(altura);
  let imc = peso / (altura * altura);
  

  let classificacao;
  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 25) classificacao = "Peso normal";
  else if (imc < 30) classificacao = "Sobrepeso";
  else classificacao = "Obesidade";

  let resultado = `IMC: ${imc.toFixed(2)} - Classificação: ${classificacao}`;

  return resultado;
}

export { exercicio_tres };
