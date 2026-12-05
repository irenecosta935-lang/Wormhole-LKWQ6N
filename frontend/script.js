import {
    Mago,
    Dragao,
    Arqueiro,
    Curandeiro,
    Paladino
} from "../backend/personagem.ts";

import { Cadastro } from "../backend/cadastro.ts";

import {
    BatalhaInvalidaError,
    JogadorDerrotadoError,
    JogadorDuplicadoError
} from "../backend/excecoes.ts";

const elemento = (id) => document.getElementById(id);

const nomes = {
    mago: "Irene - Mago",
    arqueiro: "Robin - Arqueiro",
    curandeiro: "Merlin - Curandeiro",
    paladino: "Galahad - Paladino",
    dragao: "Dragão"
};

let equipeJogador = [];
let equipeAdversaria = [];
let batalhaIniciada = false;
let modoBatalha = "duelo";

// Cria personagens utilizando as classes do backend.
function criarPersonagem(tipo, vida = 3000) {
    let instancia;

    switch (tipo) {
        case "mago":
            instancia = new Mago(nomes.mago, 250);
            break;

        case "arqueiro":
            instancia = new Arqueiro(nomes.arqueiro);
            break;

        case "curandeiro":
            instancia = new Curandeiro(nomes.curandeiro);
            break;

        case "paladino":
            instancia = new Paladino(nomes.paladino);
            break;

        case "dragao":
            instancia = new Dragao(nomes.dragao, 300);
            break;

        default:
            throw new BatalhaInvalidaError(
                "Tipo de personagem inválido."
            );
    }

    instancia.setPontosVida(vida);

    return {
        tipo,
        instancia
    };
}

function nome(personagem) {
    return personagem.instancia.getNome();
}

function vida(personagem) {
    return personagem.instancia.getPontosVida();
}

// Registra os personagens de cada equipe.
function registrarEquipe(equipe) {
    const cadastro = new Cadastro();

    try {
        equipe.forEach(personagem => {
            cadastro.adicionar(personagem.instancia);
        });
    } catch (error) {
        if (error instanceof JogadorDuplicadoError) {
            throw error;
        }

        throw error;
    }
}

function iniciarBatalha() {
    try {
        const jogador = elemento("personagem1").value;
        const adversario = elemento("personagem2").value;

        modoBatalha = elemento("modo").value;

        if (modoBatalha !== "chefe" && jogador === adversario) {
            throw new BatalhaInvalidaError(
                "Escolha personagens diferentes!"
            );
        }

        equipeJogador = [criarPersonagem(jogador)];
        equipeAdversaria = [criarPersonagem(adversario)];

        if (modoBatalha === "equipes") {
            const aliado = elemento("aliado2").value;
            const segundoAdversario = elemento("adversario2").value;

            if (aliado === jogador) {
                throw new BatalhaInvalidaError(
                    "Escolha personagens diferentes na sua equipe!"
                );
            }

            if (segundoAdversario === adversario) {
                throw new BatalhaInvalidaError(
                    "Escolha personagens diferentes na equipe adversária!"
                );
            }

            equipeJogador.push(criarPersonagem(aliado));
            equipeAdversaria.push(criarPersonagem(segundoAdversario));
        }

        if (modoBatalha === "chefe") {
            equipeAdversaria = [
                criarPersonagem("dragao", 5000)
            ];
        }

        registrarEquipe(equipeJogador);
        registrarEquipe(equipeAdversaria);

        batalhaIniciada = true;

        atualizarTela();

        elemento("resultado").textContent =
            `Batalha iniciada! Modo: ${modoBatalha.toUpperCase()}.`;

    } catch (error) {
        batalhaIniciada = false;

        elemento("resultado").textContent = error.message;
    }
}

function atualizarTela() {
    elemento("configuracaoEquipes").hidden =
        modoBatalha !== "equipes";

    elemento("equipeJogador").innerHTML =
        equipeJogador.map(p => `
            <div class="personagem">
                <h4>${nome(p)}</h4>
                <p>❤️ Vida: ${vida(p)}</p>
            </div>
        `).join("");

    elemento("equipeAdversaria").innerHTML =
        equipeAdversaria.map(p => `
            <div class="personagem">
                <h4>${nome(p)}</h4>
                <p>❤️ Vida: ${vida(p)}</p>
            </div>
        `).join("");
}

function obterVivo(equipe) {
    return equipe.find(p => vida(p) > 0);
}

function verificarVitoria() {
    if (!obterVivo(equipeAdversaria)) {
        batalhaIniciada = false;

        elemento("resultado").textContent +=
            " Sua equipe venceu a batalha!";

        return true;
    }

    if (!obterVivo(equipeJogador)) {
        batalhaIniciada = false;

        elemento("resultado").textContent +=
            " Sua equipe foi derrotada!";

        return true;
    }

    return false;
}

// Aplica dano utilizando o método do Paladino quando necessário.
function receberDano(personagem, dano) {
    const instancia = personagem.instancia;
    const vidaAnterior = vida(personagem);

    if (personagem.tipo === "paladino") {
        instancia.receberDano(dano);
    } else {
        instancia.setPontosVida(vidaAnterior - dano);
    }

    return vidaAnterior - vida(personagem);
}

function contraAtacar(mensagem) {
    if (verificarVitoria()) {
        atualizarTela();
        return;
    }

    const atacante = obterVivo(equipeAdversaria);
    const alvo = obterVivo(equipeJogador);

    if (!atacante || !alvo) return;

    try {
        atacante.instancia.validarAtaque();

        const dano = receberDano(
            alvo,
            atacante.instancia.getDanoDeAtaque()
        );

        mensagem +=
            ` ${nome(atacante)} contra-atacou causando ${dano} de dano em ${nome(alvo)}.`;

    } catch (error) {
        mensagem += ` ${error.message}`;
    }

    atualizarTela();
    elemento("resultado").textContent = mensagem;

    verificarVitoria();
}

function atacar(tipoAtaque) {
    if (!batalhaIniciada) {
        elemento("resultado").textContent =
            "Inicie uma batalha primeiro!";
        return;
    }

    let atacante;

    if (tipoAtaque === "magico") {
        atacante = equipeJogador.find(
            p => p.tipo === "mago" && vida(p) > 0
        );
    } else if (tipoAtaque === "flecha") {
        atacante = equipeJogador.find(
            p => p.tipo === "arqueiro" && vida(p) > 0
        );
    } else {
        atacante = obterVivo(equipeJogador);
    }

    if (!atacante) {
        elemento("resultado").textContent =
            "Não existe personagem disponível para essa ação!";
        return;
    }

    const alvo = obterVivo(equipeAdversaria);

    if (!alvo) return;

    try {
        atacante.instancia.validarAtaque();

        let dano;
        let mensagem;

        if (tipoAtaque === "magico") {
            dano = atacante.instancia.danoComMagica();
            mensagem = "Ataque mágico!";

        } else if (tipoAtaque === "flecha") {
            const resultado =
                atacante.instancia.calcularDanoCritico();

            dano = resultado.dano;

            mensagem = resultado.critico
                ? "Ataque crítico com flecha!"
                : "Ataque com flecha!";

        } else {
            dano = atacante.instancia.getDanoDeAtaque();
            mensagem = "Ataque físico!";
        }

        receberDano(alvo, dano);

        elemento("resultado").textContent =
            `${nome(atacante)} usou ${mensagem} e causou ${dano} de dano em ${nome(alvo)}.`;

        atualizarTela();

        if (verificarVitoria()) {
            atualizarTela();
            return;
        }

        contraAtacar(elemento("resultado").textContent);

    } catch (error) {
        if (error instanceof JogadorDerrotadoError) {
            elemento("resultado").textContent = error.message;
        } else {
            elemento("resultado").textContent =
                `Erro durante o ataque: ${error.message}`;
        }
    }
}

function curar() {
    if (!batalhaIniciada) {
        elemento("resultado").textContent =
            "Inicie uma batalha primeiro!";
        return;
    }

    const curandeiro = equipeJogador.find(
        p => p.tipo === "curandeiro" && vida(p) > 0
    );

    if (!curandeiro) {
        elemento("resultado").textContent =
            "Não existe Curandeiro disponível na sua equipe!";
        return;
    }

    const aliado = equipeJogador
        .filter(p => vida(p) > 0)
        .sort((a, b) => vida(a) - vida(b))[0];

    if (!aliado) return;

    try {
        curandeiro.instancia.validarAtaque();

        const vidaAnterior = vida(aliado);

        curandeiro.instancia.curar(
            aliado.instancia,
            500
        );

        const recuperado = vida(aliado) - vidaAnterior;

        atualizarTela();

        contraAtacar(
            `${nome(curandeiro)} curou ${nome(aliado)} em ${recuperado} pontos.`
        );

    } catch (error) {
        elemento("resultado").textContent = error.message;
    }
}

function defender() {
    if (!batalhaIniciada) {
        elemento("resultado").textContent =
            "Inicie uma batalha primeiro!";
        return;
    }

    const paladino = equipeJogador.find(
        p => p.tipo === "paladino" && vida(p) > 0
    );

    if (!paladino) {
        elemento("resultado").textContent =
            "Não existe Paladino disponível na sua equipe!";
        return;
    }

    const atacante = obterVivo(equipeAdversaria);

    if (!atacante) return;

    const vidaAnterior = vida(paladino);

    receberDano(
        paladino,
        atacante.instancia.getDanoDeAtaque()
    );

    const danoRecebido = vidaAnterior - vida(paladino);

    elemento("resultado").textContent =
        `${nome(paladino)} defendeu e recebeu apenas ${danoRecebido} de dano.`;

    atualizarTela();
    verificarVitoria();
}

function fugir() {
    if (!batalhaIniciada) {
        elemento("resultado").textContent =
            "Não existe uma batalha em andamento.";
        return;
    }

    batalhaIniciada = false;

    elemento("resultado").textContent =
        "Você fugiu da batalha!";
}

elemento("modo").addEventListener("change", () => {
    elemento("configuracaoEquipes").hidden =
        elemento("modo").value !== "equipes";
});

elemento("iniciarBatalha").addEventListener(
    "click",
    iniciarBatalha
);

elemento("ataqueMagico").addEventListener(
    "click",
    () => atacar("magico")
);

elemento("ataqueFisico").addEventListener(
    "click",
    () => atacar("fisico")
);

elemento("ataqueFlecha").addEventListener(
    "click",
    () => atacar("flecha")
);

elemento("curar").addEventListener("click", curar);
elemento("defender").addEventListener("click", defender);
elemento("fugir").addEventListener("click", fugir);
