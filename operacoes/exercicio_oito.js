

async function exercicio_oito(vetorBase, local, numero) {
  local = parseInt(local);
  numero = parseInt(numero);

  let vetorAtualizado = [...vetorBase];

  vetorAtualizado[local] = numero;

  return vetorAtualizado;

}

export { exercicio_oito };

