async function exercicio_quatro(resp1, resp2) {
  resp1 = String(resp1).toLowerCase() === 'sim';
  resp2 = String(resp2).toLowerCase() === 'sim';

  let resultado;
  if (resp1 && resp2) {
    return resultado = 'Você gosta de sushi e hamburguer.';
  } else if (!resp1 && !resp2) {
    return resultado = 'Você não gosta de sushi nem de hamburguer.';
  } else { return resultado = 'Você gosta de um e não do outro.'; }

}

export { exercicio_quatro };
