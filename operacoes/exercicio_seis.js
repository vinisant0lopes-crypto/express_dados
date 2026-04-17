async function exercicio_seis(mes) {
 mes = parseInt(mes);

 let resultado;
  switch (mes) {
    case 1: return resultado = "Janeiro";
    case 2: return resultado = "Fevereiro";
    case 3: return resultado = "Março";
    case 4: return resultado = "Abril"; 
    case 5: return resultado = "Maio";
    case 6: return resultado = "Junho";
    case 7: return resultado = "Julho";
    case 8: return resultado = "Agosto";
    case 9: return resultado = "Setembro";
    case 10: return resultado = "Outubro";
    case 11: return resultado = "Novembro";
    case 12: return resultado = "Dezembro";
    default: return resultado = "Mês inválido";
  }
}

export { exercicio_seis };


