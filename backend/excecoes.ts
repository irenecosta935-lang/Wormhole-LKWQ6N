export class JogadorDuplicadoError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "JogadorDuplicadoError";
    }
}

export class JogadorDerrotadoError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "JogadorDerrotadoError";
    }
}

export class BatalhaInvalidaError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "BatalhaInvalidaError";
    }
}
