"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cadastro = void 0;
var excecoes_1 = require("./excecoes");
var Cadastro = /** @class */ (function () {
    function Cadastro() {
        this._personagens = [];
    }
    Cadastro.prototype.adicionar = function (personagem) {
        var duplicado = this._personagens.some(function (p) { return p.getNome() === personagem.getNome(); });
        if (duplicado) {
            throw new excecoes_1.JogadorDuplicadoError("O personagem ".concat(personagem.getNome(), " j\u00E1 est\u00E1 cadastrado!"));
        }
        this._personagens.push(personagem);
    };
    return Cadastro;
}());
exports.Cadastro = Cadastro;
