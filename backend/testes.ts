import {
    Mago,
    Arqueiro,
    Curandeiro,
    Paladino
} from './personagem';

import { Cadastro } from './cadastro';
import { JogadorDuplicadoError } from './excecoes';

const mago = new Mago('Irene', 250);

const danoMagico = mago.danoComMagica();

console.log('Teste 1 - Ataque mágico');

if (danoMagico === 500) {
    console.log('APROVADO: dano mágico igual a 500.');
} else {
    console.log(`FALHOU: dano encontrado ${danoMagico}.`);
}

const arqueiro = new Arqueiro('Robin');

const resultadoFlecha = arqueiro.calcularDanoCritico();

console.log('\nTeste 2 - Ataque do Arqueiro');

if (
    resultadoFlecha.dano === 250 ||
    resultadoFlecha.dano === 500
) {
    console.log(
        `APROVADO: dano válido de ${resultadoFlecha.dano}.`
    );
} else {
    console.log('FALHOU: dano inesperado.');
}

const curandeiro = new Curandeiro('Merlin');

mago.setPontosVida(2900);
curandeiro.curar(mago, 500);

console.log('\nTeste 3 - Cura do Curandeiro');

if (mago.getPontosVida() === 3000) {
    console.log('APROVADO: vida restaurada até o limite de 3000.');
} else {
    console.log('FALHOU: limite de vida não respeitado.');
}

const paladino = new Paladino('Galahad');

paladino.receberDano(250);

console.log('\nTeste 4 - Defesa do Paladino');

if (paladino.getPontosVida() === 2875) {
    console.log('APROVADO: Paladino reduziu o dano pela metade.');
} else {
    console.log('FALHOU: redução de dano incorreta.');
}

const cadastro = new Cadastro();

cadastro.adicionar(new Mago('Arthur', 250));

console.log('\nTeste 5 - Cadastro de personagem duplicado');

try {
    cadastro.adicionar(new Mago('Arthur', 250));
    console.log('FALHOU: permitiu cadastrar personagem duplicado.');
} catch (error) {
    console.log('Erro encontrado:', error);

    if (
        error instanceof Error &&
        error.name === 'JogadorDuplicadoError'
    ) {
        console.log('APROVADO: exceção de jogador duplicado lançada.');
    } else {
        console.log('FALHOU: exceção inesperada.');
    }
}


























































































































































































































































































































































































































