
async function exercicio_cinco(idade) {
  idade = parseInt(idade);

  let classificacao;
  if (idade < 9) {
    classificacao = "Criança";
    } else if (idade < 14) {
      classificacao = "Pré-adolescente";
    } else if (idade < 18) {
      classificacao = "Adolescente";
    } else if (idade < 60) {
      classificacao = "Adulto";
    } else {
      classificacao = "Idoso";
    }

  return `Idade: ${idade} - Classificação: ${classificacao}`;
}

export { exercicio_cinco };
