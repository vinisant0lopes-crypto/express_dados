import { exercicio_um } from './operacoes/exercicio_um.js';
import { exercicio_dois } from './operacoes/exercicio_dois.js';
import { exercicio_tres } from './operacoes/exercicio_tres.js';
import { exercicio_quatro } from './operacoes/exercicio_quatro.js';
import { exercicio_cinco } from './operacoes/exercicio_cinco.js';
import { exercicio_seis } from './operacoes/exercicio_seis.js';
import { exercicio_sete } from './operacoes/exercicio_sete.js';
import { exercicio_oito } from './operacoes/exercicio_oito.js';




import express from 'express';

const app = express();



// params
app.get('/exercicioUm/:resp', async (req, res) => {
    let { resp } = req.params;

    let resultado = await exercicio_um(resp);
    res.send(resultado);
})

// queryString
// URL: http://localhost:3000/exercicioDois?n1=20&n2=25
app.get('/exercicioDois', async (req, res) => {
    let {n1, n2} = req.query;
    let resultado = await exercicio_dois(n1, n2);
    res.send(resultado);

})

// params
app.get('/exercicioTres/:peso/:altura', async (req, res) => {
    let { peso, altura } = req.params;

    let resultado = await exercicio_tres(peso, altura);
    res.send(resultado);
})

// queryString
// URL: http://localhost:3000/exercicioQuatro?resp1=Sim&resp2=Não
app.get('/exercicioQuatro', async (req, res) => {
    let {resp1, resp2} = req.query;
    let resultado = await exercicio_quatro(resp1, resp2);
    res.send(`você gosta de sushi? <br> <b>${resp1}</b> <br> você gosta de hamburguer? <br> <b>${resp2}</b> <br> ${resultado}`);

})

// params
app.get('/exercicioCinco/:idade', async (req, res) => {
    let { idade } = req.params;

    let resultado = await exercicio_cinco(idade);
    res.send(resultado);
})

// queryString
// URL: http://localhost:3000/exercicioSeis?mes=1
app.get('/exercicioSeis', async (req, res) => {
    let {mes} = req.query;
    let resultado = await exercicio_seis(mes);
    res.send(resultado);
})

// params
app.get('/exercicioSete/:base/:elevado', async (req, res) => {
    let { base, elevado } = req.params;

    let resultado = await exercicio_sete(base, elevado);
    res.send(resultado);
})

// queryString
// URL: http://localhost:3000/exercicioOito?local=2&numero=10
app.get('/exercicioOito', async (req, res) => {
    let vetorBase = [1, 2, 3, 4, 5];
    let {local, numero} = req.query;
    let resultado = await exercicio_oito(vetorBase, local, numero);
    res.send(`
        <h2 style="font-size:24px;">vetor base: ${vetorBase}</h2> <br>
        local de alteração: ${local} <br>
        numero a ser inserido: ${numero} <br>
        <h2 style="font-size:24px;">vetor atualizado: ${resultado}</h2> <br>
        <br>
        lembre que o vetor começa com a posição 0, ou seja, local 2 é o número 3 do vetor.`);
})





app.listen(3000, () => {
    console.log('Primeiro exercicio: http://localhost:3000/exercicioUm/Ola_Mundo')
    console.log('Segundo exercicio: http://localhost:3000/exercicioDois?n1=20&n2=25')
    console.log('Terceiro exercicio: http://localhost:3000/exercicioTres/80/20')
    console.log('Quarto exercicio: http://localhost:3000/exercicioQuatro?resp1=Sim&resp2=Não')
    console.log('Quinto exercicio: http://localhost:3000/exercicioCinco/25')
    console.log('Sexto exercicio: http://localhost:3000/exercicioSeis?mes=6')
    console.log('Sétimo exercicio: http://localhost:3000/exercicioSete/2/3')
    console.log('Oitavo exercicio: http://localhost:3000/exercicioOito?local=2&numero=10')
})

// executar npm run dev para rodar o servidor e acessar as rotas no navegador ou usando o postman.