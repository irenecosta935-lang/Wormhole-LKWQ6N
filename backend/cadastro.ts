import { Personagem } from './personagem';
import { JogadorDuplicadoError } from './excecoes';

export class Cadastro {
    private _personagens: Personagem[] = [];
adicionar(personagem: Personagem): void {
    const duplicado = this._personagens.some(
        (p) => p.getNome() === personagem.getNome()
    );

    if (duplicado) {
        throw new JogadorDuplicadoError(
            `O personagem ${personagem.getNome()} já está cadastrado!`
        );
    }

    this._personagens.push(personagem);
}
}

