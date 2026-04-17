async function exercicio_dois(n1,n2) {
   n1 = parseInt(n1)
   n2 = parseInt(n2)

   let resultado = `Soma: ${n1 + n2} <br>
   Subtração: ${n1 - n2} <br>
   Multiplicação: ${n1 * n2} <br>
   Divisão: ${n1 / n2}`;
   return resultado

}

export { exercicio_dois };