"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = exports.Paladino = exports.Curandeiro = exports.Arqueiro = exports.Dragao = exports.Mago = exports.Personagem = exports.ExcessoDeDanoError = void 0;
// Exceção quando o dano de ataque ultrapassa 500
var excecoes_1 = require("./excecoes");
var ExcessoDeDanoError = /** @class */ (function (_super) {
    __extends(ExcessoDeDanoError, _super);
    function ExcessoDeDanoError(message) {
        var _this = _super.call(this, message) || this;
        _this.name = "ExcessoDeDanoError";
        return _this;
    }
    return ExcessoDeDanoError;
}(Error));
exports.ExcessoDeDanoError = ExcessoDeDanoError;
// Classe principal
var Personagem = /** @class */ (function () {
    function Personagem(nome, danoDeAtaque) {
        this._nome = nome;
        this._danoDeAtaque = danoDeAtaque;
        this._pontosVida = 3000;
    }
    // Getters
    Personagem.prototype.getDanoDeAtaque = function () {
        return this._danoDeAtaque;
    };
    Personagem.prototype.getNome = function () {
        return this._nome;
    };
    Personagem.prototype.getPontosVida = function () {
        return this._pontosVida;
    };
    Personagem.prototype.validarAtaque = function () {
        if (this._pontosVida <= 0) {
            throw new excecoes_1.JogadorDerrotadoError("".concat(this._nome, " est\u00E1 derrotado e n\u00E3o pode atacar!"));
        }
    };
    // Setter do dano de ataque
    Personagem.prototype.setDanoDeAtaque = function (danoDeAtaque) {
        try {
            if (danoDeAtaque > 500) {
                throw new ExcessoDeDanoError("Dano de ataque excede o limite de 500");
            }
            this._danoDeAtaque = danoDeAtaque;
        }
        catch (error) {
            if (error instanceof ExcessoDeDanoError) {
                console.error(error.message);
            }
            else {
                console.error("Erro inesperado");
            }
        }
    };
    // Setter dos pontos de vida
    Personagem.prototype.setPontosVida = function (pontosVida) {
        this._pontosVida = Math.max(0, pontosVida);
    };
    return Personagem;
}());
exports.Personagem = Personagem;
// Classe Mago: herança de Personagem
var Mago = /** @class */ (function (_super) {
    __extends(Mago, _super);
    function Mago(nome, danoMagico) {
        var _this = _super.call(this, nome, 250) || this;
        _this._danoMagico = danoMagico;
        return _this;
    }
    Mago.prototype.danoComMagica = function () {
        return this.getDanoDeAtaque() + this._danoMagico;
    };
    return Mago;
}(Personagem));
exports.Mago = Mago;
// Classe Dragão: herança de Mago
var Dragao = /** @class */ (function (_super) {
    __extends(Dragao, _super);
    function Dragao(nome, danoMagico) {
        return _super.call(this, nome, danoMagico) || this;
    }
    // Sobrescrita de método (override)
    Dragao.prototype.danoComMagica = function () {
        return this.getDanoDeAtaque() + this._danoMagico + 100;
    };
    return Dragao;
}(Mago));
exports.Dragao = Dragao;
// Classe Arqueiro: possibilidade de causar dano crítico
var Arqueiro = /** @class */ (function (_super) {
    __extends(Arqueiro, _super);
    function Arqueiro(nome) {
        return _super.call(this, nome, 250) || this;
    }
    Arqueiro.prototype.calcularDanoCritico = function () {
        var critico = Math.random() < 0.25;
        var dano = critico
            ? this.getDanoDeAtaque() * 2
            : this.getDanoDeAtaque();
        return { dano: dano, critico: critico };
    };
    return Arqueiro;
}(Personagem));
exports.Arqueiro = Arqueiro;
// Classe Curandeiro: recuperação da vida de aliados
var Curandeiro = /** @class */ (function (_super) {
    __extends(Curandeiro, _super);
    function Curandeiro(nome) {
        return _super.call(this, nome, 150) || this;
    }
    Curandeiro.prototype.curar = function (aliado, quantidade) {
        if (quantidade <= 0) {
            throw new Error("A quantidade de cura deve ser positiva.");
        }
        var vidaAnterior = aliado.getPontosVida();
        var novaVida = Math.min(3000, vidaAnterior + quantidade);
        aliado.setPontosVida(novaVida);
        console.log("".concat(this.getNome(), " curou ").concat(aliado.getNome(), " em ").concat(novaVida - vidaAnterior, " pontos."));
    };
    return Curandeiro;
}(Personagem));
exports.Curandeiro = Curandeiro;
// Classe Paladino: redução dos danos recebidos
var Paladino = /** @class */ (function (_super) {
    __extends(Paladino, _super);
    function Paladino(nome) {
        return _super.call(this, nome, 200) || this;
    }
    Paladino.prototype.receberDano = function (valor) {
        var danoReduzido = Math.floor(valor * 0.5);
        this.setPontosVida(this.getPontosVida() - danoReduzido);
        console.log("".concat(this.getNome(), " reduziu o dano de ").concat(valor, " para ").concat(danoReduzido, "."));
    };
    return Paladino;
}(Personagem));
exports.Paladino = Paladino;
// Função principal para demonstrar o polimorfismo
function main() {
    function bolaDeFogo(personagemMagico) {
        console.log("Bola de fogo lançada");
    }
    var personagem1 = new Mago("Irene", 250);
    bolaDeFogo(personagem1);
    // Polimorfismo: referência do tipo Mago recebe um Dragao
    var personagem2 = new Dragao("Dragão", 250);
    bolaDeFogo(personagem2);
    // Demonstração da sobrescrita de método
    console.log("Dano do dragão com bola de fogo: " +
        personagem2.danoComMagica());
    console.log("Dano do mago com bola de fogo: " +
        personagem1.danoComMagica());
}
exports.main = main;
