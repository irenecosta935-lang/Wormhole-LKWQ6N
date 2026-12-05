"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var personagem_1 = require("./personagem");
var cadastro_1 = require("./cadastro");
var mago = new personagem_1.Mago('Irene', 250);
var danoMagico = mago.danoComMagica();
console.log('Teste 1 - Ataque mágico');
if (danoMagico === 500) {
    console.log('APROVADO: dano mágico igual a 500.');
}
else {
    console.log("FALHOU: dano encontrado ".concat(danoMagico, "."));
}
var arqueiro = new personagem_1.Arqueiro('Robin');
var resultadoFlecha = arqueiro.calcularDanoCritico();
console.log('\nTeste 2 - Ataque do Arqueiro');
if (resultadoFlecha.dano === 250 ||
    resultadoFlecha.dano === 500) {
    console.log("APROVADO: dano v\u00E1lido de ".concat(resultadoFlecha.dano, "."));
}
else {
    console.log('FALHOU: dano inesperado.');
}
var curandeiro = new personagem_1.Curandeiro('Merlin');
mago.setPontosVida(2900);
curandeiro.curar(mago, 500);
console.log('\nTeste 3 - Cura do Curandeiro');
if (mago.getPontosVida() === 3000) {
    console.log('APROVADO: vida restaurada até o limite de 3000.');
}
else {
    console.log('FALHOU: limite de vida não respeitado.');
}
var paladino = new personagem_1.Paladino('Galahad');
paladino.receberDano(250);
console.log('\nTeste 4 - Defesa do Paladino');
if (paladino.getPontosVida() === 2875) {
    console.log('APROVADO: Paladino reduziu o dano pela metade.');
}
else {
    console.log('FALHOU: redução de dano incorreta.');
}
var cadastro = new cadastro_1.Cadastro();
cadastro.adicionar(new personagem_1.Mago('Arthur', 250));
console.log('\nTeste 5 - Cadastro de personagem duplicado');
try {
    cadastro.adicionar(new personagem_1.Mago('Arthur', 250));
    console.log('FALHOU: permitiu cadastrar personagem duplicado.');
}
catch (error) {
    console.log('Erro encontrado:', error);
    if (error instanceof Error &&
        error.name === 'JogadorDuplicadoError') {
        console.log('APROVADO: exceção de jogador duplicado lançada.');
    }
    else {
        console.log('FALHOU: exceção inesperada.');
    }
}
