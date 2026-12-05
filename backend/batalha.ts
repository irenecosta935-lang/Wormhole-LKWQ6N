import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline/promises';
import { Cadastro } from './cadastro';
import {
    Personagem,
    Mago,
    Dragao,
    Arqueiro,
    Curandeiro,
    Paladino
} from './personagem';

const terminal = createInterface({
    input: stdin,
    output: stdout
});

async function batalha(
    mago: Mago,
    dragao: Dragao,
    arqueiro: Arqueiro,
    curandeiro: Curandeiro,
    paladino: Paladino
): Promise<void> {

    
        console.log('\n=== BATALHA EM EQUIPE ===');

        console.log(`${mago.getNome()}: ${mago.getPontosVida()} de vida`);
        console.log(`${arqueiro.getNome()}: ${arqueiro.getPontosVida()} de vida`);
        console.log(`${paladino.getNome()}: ${paladino.getPontosVida()} de vida`);
        console.log(`${dragao.getNome()}: ${dragao.getPontosVida()} de vida`);

        let vencedorDoAtaque = '';

        while (
            (mago.getPontosVida() > 0 ||
             arqueiro.getPontosVida() > 0 ||
             paladino.getPontosVida() > 0) &&
            dragao.getPontosVida() > 0
        ) {

            console.log('\nEscolha uma ação:');
            console.log('1 - Irene: atacar com magia');
            console.log('2 - Irene: ataque físico');
            console.log('3 - Fugir');
            console.log('4 - Robin: atacar com flecha');
            console.log('5 - Merlin: curar Irene');
            console.log('6 - Merlin: curar Robin');
            console.log('7 - Galahad: ataque físico');
            console.log('8 - Merlin: curar Galahad');

            const escolha = await terminal.question(
                'Digite o número da ação desejada: '
            );

            switch (escolha) {

                case '1': {
                    if (mago.getPontosVida() <= 0) {
                        console.log('Irene foi derrotada.');
                        continue;
                    }

                    mago.validarAtaque();
                    const dano = mago.danoComMagica();

                    dragao.setPontosVida(
                        Math.max(0, dragao.getPontosVida() - dano)
                    );

                    vencedorDoAtaque = mago.getNome();

                    console.log(`${mago.getNome()} atacou com magia causando ${dano} de dano.`);
                    break;
                }

                case '2': {
                    if (mago.getPontosVida() <= 0) {
                        console.log('Irene foi derrotada.');
                        continue;
                    }

                    mago.validarAtaque();
                    const dano = mago.getDanoDeAtaque();

                    dragao.setPontosVida(
                        Math.max(0, dragao.getPontosVida() - dano)
                    );

                    vencedorDoAtaque = mago.getNome();

                    console.log(`${mago.getNome()} atacou fisicamente causando ${dano} de dano.`);
                    break;
                }

                case '3':
                console.log('Você fugiu da batalha!');
                return;

                case '4': {
                    if (arqueiro.getPontosVida() <= 0) {
                        console.log('Robin foi derrotado.');
                        continue;
                    }

                    arqueiro.validarAtaque();
                    const resultado = arqueiro.calcularDanoCritico();

                    dragao.setPontosVida(
                        Math.max(0, dragao.getPontosVida() - resultado.dano)
                    );

                    vencedorDoAtaque = arqueiro.getNome();

                    console.log(
                        `${arqueiro.getNome()} causou ${resultado.dano} de dano${resultado.critico ? ' com ataque crítico!' : ' com flecha.'}`
                    );
                    break;
                }

                case '5': {
                    if (mago.getPontosVida() <= 0) {
                        console.log('Irene foi derrotada e não pode ser curada.');
                        continue;
                    }

                    curandeiro.curar(mago, 500);
                    break;
                }

                case '6': {
                    if (arqueiro.getPontosVida() <= 0) {
                        console.log('Robin foi derrotado e não pode ser curado.');
                        continue;
                    }

                    curandeiro.curar(arqueiro, 500);
                    break;
                }

                case '7': {
                    if (paladino.getPontosVida() <= 0) {
                        console.log('Galahad foi derrotado.');
                        continue;
                    }

                    paladino.validarAtaque();
                    const dano = paladino.getDanoDeAtaque();

                    dragao.setPontosVida(
                        Math.max(0, dragao.getPontosVida() - dano)
                    );

                    vencedorDoAtaque = paladino.getNome();

                    console.log(`${paladino.getNome()} atacou causando ${dano} de dano.`);
                    break;
                }

                case '8': {
                    if (paladino.getPontosVida() <= 0) {
                        console.log('Galahad foi derrotado e não pode ser curado.');
                        continue;
                    }

                    curandeiro.curar(paladino, 500);
                    break;
                }

                default:
                    console.log('Ação inválida. Tente novamente.');
                    continue;
            }

            if (dragao.getPontosVida() <= 0) {
                break;
            }

            // Dragão escolhe um herói vivo para atacar
            const heroisVivos = [mago, arqueiro, paladino].filter(
                heroi => heroi.getPontosVida() > 0
            );

            const alvo = heroisVivos[
                Math.floor(Math.random() * heroisVivos.length)
            ];

            dragao.validarAtaque();

            const danoDragao = dragao.getDanoDeAtaque();

            // Paladino reduz o dano recebido pela metade
            if (alvo instanceof Paladino) {
                alvo.receberDano(danoDragao);
            } else {
                alvo.setPontosVida(
                    Math.max(0, alvo.getPontosVida() - danoDragao)
                );
            }

            console.log(`${dragao.getNome()} atacou ${alvo.getNome()}.`);

            console.log('\n=== VIDA DOS PERSONAGENS ===');
            console.log(`${mago.getNome()}: ${mago.getPontosVida()}`);
            console.log(`${arqueiro.getNome()}: ${arqueiro.getPontosVida()}`);
            console.log(`${paladino.getNome()}: ${paladino.getPontosVida()}`);
            console.log(`${dragao.getNome()}: ${dragao.getPontosVida()}`);
        }

        if (dragao.getPontosVida() <= 0) {
            console.log(`\n${dragao.getNome()} foi derrotado por ${vencedorDoAtaque}!`);
        } else {
            console.log('\nA equipe foi derrotada pelo Dragão!');
        }

}

async function duelo(
    jogador1: Personagem,
    jogador2: Personagem
): Promise<void> {

    console.log('\n=== MODO DUELO ===');
    console.log(`${jogador1.getNome()} VS ${jogador2.getNome()}`);

    while (
        jogador1.getPontosVida() > 0 &&
        jogador2.getPontosVida() > 0
    ) {
        jogador1.validarAtaque();
        const dano1 = jogador1.getDanoDeAtaque();

        jogador2.setPontosVida(
            Math.max(0, jogador2.getPontosVida() - dano1)
        );

        console.log(
            `${jogador1.getNome()} atacou ${jogador2.getNome()} causando ${dano1} de dano.`
        );

        if (jogador2.getPontosVida() <= 0) {
            break;
        }
        jogador2.validarAtaque();
        const dano2 = jogador2.getDanoDeAtaque();

        jogador1.setPontosVida(
            Math.max(0, jogador1.getPontosVida() - dano2)
        );

        console.log(
            `${jogador2.getNome()} atacou ${jogador1.getNome()} causando ${dano2} de dano.`
        );
    }

    const vencedor = jogador1.getPontosVida() > 0
        ? jogador1
        : jogador2;

    console.log(`\n${vencedor.getNome()} venceu o Duelo!`);
}

async function contraChefe(): Promise<void> {
    console.log('\n=== MODO CONTRA O CHEFE ===');

    // O Dragão começa com mais vida neste modo
    dragao.setPontosVida(5000);

    console.log(`${dragao.getNome()} apareceu como CHEFE!`);
    console.log(`Vida do Dragão: ${dragao.getPontosVida()}`);

    await batalha(
        mago,
        dragao,
        arqueiro,
        curandeiro,
        paladino
    );
}

async function selecionarModo(): Promise<string> {

    console.log('\n=== ARENA DE BATALHA ===');
    console.log('1 - Duelo');
    console.log('2 - Equipes');
    console.log('3 - Contra o Chefe');

    const modo = await terminal.question(
        'Escolha o modo de batalha: '
    );

    return modo.trim();
}

// Cadastro dos personagens
const cadastro = new Cadastro();

const mago = new Mago('Irene', 250);
const dragao = new Dragao('Dragão', 300);
const arqueiro = new Arqueiro('Robin');
const curandeiro = new Curandeiro('Merlin');
const paladino = new Paladino('Galahad');


try {
    cadastro.adicionar(mago);
    cadastro.adicionar(dragao);
    cadastro.adicionar(arqueiro);
    cadastro.adicionar(curandeiro);
    cadastro.adicionar(paladino);

} catch (erro) {
    console.error('Erro no cadastro:', erro);
}



async function iniciarJogo(): Promise<void> {
    const modo = await selecionarModo();

    switch (modo) {
        case '1':
        console.log('\nModo Duelo selecionado.');
        await duelo(mago, arqueiro);
        terminal.close();
        break;

        case '2':
            console.log('\nModo Equipes selecionado.');
            await batalha(
                mago,
                dragao,
                arqueiro,
                curandeiro,
                paladino
            );
            break;

            case '3':
        console.log('\nModo Contra o Chefe selecionado.');
        await contraChefe();
        break;

        default:
            console.log('Opção inválida.');
    }
}

void iniciarJogo().catch(console.error);
