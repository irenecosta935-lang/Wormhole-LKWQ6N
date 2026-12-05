// Exceção quando o dano de ataque ultrapassa 500
import { JogadorDerrotadoError } from './excecoes';
export class ExcessoDeDanoError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ExcessoDeDanoError";
    }
}

// Classe principal
export class Personagem {
    private _pontosVida: number;
    private _danoDeAtaque: number;
    private _nome: string;

    constructor(nome: string, danoDeAtaque: number) {
        this._nome = nome;
        this._danoDeAtaque = danoDeAtaque;
        this._pontosVida = 3000;
    }

    // Getters
    getDanoDeAtaque(): number {
        return this._danoDeAtaque;
    }

    getNome(): string {
        return this._nome;
    }

    getPontosVida(): number {
        return this._pontosVida;
    }
    validarAtaque(): void {
    if (this._pontosVida <= 0) {
        throw new JogadorDerrotadoError(
            `${this._nome} está derrotado e não pode atacar!`
        );
    }
}
    // Setter do dano de ataque
    setDanoDeAtaque(danoDeAtaque: number): void {
        try {
            if (danoDeAtaque > 500) {
                throw new ExcessoDeDanoError(
                    "Dano de ataque excede o limite de 500"
                );
            }

            this._danoDeAtaque = danoDeAtaque;

        } catch (error) {
            if (error instanceof ExcessoDeDanoError) {
                console.error(error.message);
            } else {
                console.error("Erro inesperado");
            }
        }
    }

    // Setter dos pontos de vida
    setPontosVida(pontosVida: number): void {
        this._pontosVida = Math.max(0, pontosVida);
    }
}

// Classe Mago: herança de Personagem
export class Mago extends Personagem {
     protected _danoMagico: number;

    constructor(nome: string, danoMagico: number) {
        super(nome, 250);
        this._danoMagico = danoMagico;
    }

    danoComMagica(): number {
        return this.getDanoDeAtaque() + this._danoMagico;
    }
}

// Classe Dragão: herança de Mago
export class Dragao extends Mago {
    constructor(nome: string, danoMagico: number) {
        super(nome, danoMagico);
    }

    // Sobrescrita de método (override)
    override danoComMagica(): number {
        return this.getDanoDeAtaque() + this._danoMagico + 100;
    }
}
// Classe Arqueiro: possibilidade de causar dano crítico
export class Arqueiro extends Personagem {
    constructor(nome: string) {
        super(nome, 250);
    }

    calcularDanoCritico(): { dano: number; critico: boolean } {
        const critico = Math.random() < 0.25;

        const dano = critico
            ? this.getDanoDeAtaque() * 2
            : this.getDanoDeAtaque();

        return { dano, critico };
    }
}
// Classe Curandeiro: recuperação da vida de aliados
export class Curandeiro extends Personagem {
    constructor(nome: string) {
        super(nome, 150);
    }

  curar(aliado: Personagem, quantidade: number): void {
    if (quantidade <= 0) {
        throw new Error("A quantidade de cura deve ser positiva.");
    }

    const vidaAnterior = aliado.getPontosVida();

    const novaVida = Math.min(
        3000,
        vidaAnterior + quantidade
    );

    aliado.setPontosVida(novaVida);

    console.log(
        `${this.getNome()} curou ${aliado.getNome()} em ${novaVida - vidaAnterior} pontos.`
    );
}
}

// Classe Paladino: redução dos danos recebidos
export class Paladino extends Personagem {
    constructor(nome: string) {
        super(nome, 200);
    }

    receberDano(valor: number): void {
        const danoReduzido = Math.floor(valor * 0.5);

        this.setPontosVida(
            this.getPontosVida() - danoReduzido
        );

        console.log(
            `${this.getNome()} reduziu o dano de ${valor} para ${danoReduzido}.`
        );
    }
}
// Função principal para demonstrar o polimorfismo
export function main(): void {

    function bolaDeFogo(personagemMagico: Mago): void {
        console.log("Bola de fogo lançada");
    }

    const personagem1 = new Mago("Irene", 250);

    bolaDeFogo(personagem1);

    // Polimorfismo: referência do tipo Mago recebe um Dragao
    const personagem2: Mago = new Dragao("Dragão", 250);

    bolaDeFogo(personagem2);

    // Demonstração da sobrescrita de método
    console.log(
        "Dano do dragão com bola de fogo: " +
        personagem2.danoComMagica()
    );

    console.log(
        "Dano do mago com bola de fogo: " +
        personagem1.danoComMagica()
    );
}
