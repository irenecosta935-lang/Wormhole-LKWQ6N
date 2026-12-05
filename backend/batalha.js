"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var node_process_1 = require("node:process");
var promises_1 = require("node:readline/promises");
var cadastro_1 = require("./cadastro");
var personagem_1 = require("./personagem");
var terminal = (0, promises_1.createInterface)({
    input: node_process_1.stdin,
    output: node_process_1.stdout
});
function batalha(mago, dragao, arqueiro, curandeiro, paladino) {
    return __awaiter(this, void 0, void 0, function () {
        var vencedorDoAtaque, escolha, dano, dano, resultado, dano, heroisVivos, alvo, danoDragao;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('\n=== BATALHA EM EQUIPE ===');
                    console.log("".concat(mago.getNome(), ": ").concat(mago.getPontosVida(), " de vida"));
                    console.log("".concat(arqueiro.getNome(), ": ").concat(arqueiro.getPontosVida(), " de vida"));
                    console.log("".concat(paladino.getNome(), ": ").concat(paladino.getPontosVida(), " de vida"));
                    console.log("".concat(dragao.getNome(), ": ").concat(dragao.getPontosVida(), " de vida"));
                    vencedorDoAtaque = '';
                    _a.label = 1;
                case 1:
                    if (!((mago.getPontosVida() > 0 ||
                        arqueiro.getPontosVida() > 0 ||
                        paladino.getPontosVida() > 0) &&
                        dragao.getPontosVida() > 0)) return [3 /*break*/, 3];
                    console.log('\nEscolha uma ação:');
                    console.log('1 - Irene: atacar com magia');
                    console.log('2 - Irene: ataque físico');
                    console.log('3 - Fugir');
                    console.log('4 - Robin: atacar com flecha');
                    console.log('5 - Merlin: curar Irene');
                    console.log('6 - Merlin: curar Robin');
                    console.log('7 - Galahad: ataque físico');
                    console.log('8 - Merlin: curar Galahad');
                    return [4 /*yield*/, terminal.question('Digite o número da ação desejada: ')];
                case 2:
                    escolha = _a.sent();
                    switch (escolha) {
                        case '1': {
                            if (mago.getPontosVida() <= 0) {
                                console.log('Irene foi derrotada.');
                                return [3 /*break*/, 1];
                            }
                            mago.validarAtaque();
                            dano = mago.danoComMagica();
                            dragao.setPontosVida(Math.max(0, dragao.getPontosVida() - dano));
                            vencedorDoAtaque = mago.getNome();
                            console.log("".concat(mago.getNome(), " atacou com magia causando ").concat(dano, " de dano."));
                            break;
                        }
                        case '2': {
                            if (mago.getPontosVida() <= 0) {
                                console.log('Irene foi derrotada.');
                                return [3 /*break*/, 1];
                            }
                            mago.validarAtaque();
                            dano = mago.getDanoDeAtaque();
                            dragao.setPontosVida(Math.max(0, dragao.getPontosVida() - dano));
                            vencedorDoAtaque = mago.getNome();
                            console.log("".concat(mago.getNome(), " atacou fisicamente causando ").concat(dano, " de dano."));
                            break;
                        }
                        case '3':
                            console.log('Você fugiu da batalha!');
                            return [2 /*return*/];
                        case '4': {
                            if (arqueiro.getPontosVida() <= 0) {
                                console.log('Robin foi derrotado.');
                                return [3 /*break*/, 1];
                            }
                            arqueiro.validarAtaque();
                            resultado = arqueiro.calcularDanoCritico();
                            dragao.setPontosVida(Math.max(0, dragao.getPontosVida() - resultado.dano));
                            vencedorDoAtaque = arqueiro.getNome();
                            console.log("".concat(arqueiro.getNome(), " causou ").concat(resultado.dano, " de dano").concat(resultado.critico ? ' com ataque crítico!' : ' com flecha.'));
                            break;
                        }
                        case '5': {
                            if (mago.getPontosVida() <= 0) {
                                console.log('Irene foi derrotada e não pode ser curada.');
                                return [3 /*break*/, 1];
                            }
                            curandeiro.curar(mago, 500);
                            break;
                        }
                        case '6': {
                            if (arqueiro.getPontosVida() <= 0) {
                                console.log('Robin foi derrotado e não pode ser curado.');
                                return [3 /*break*/, 1];
                            }
                            curandeiro.curar(arqueiro, 500);
                            break;
                        }
                        case '7': {
                            if (paladino.getPontosVida() <= 0) {
                                console.log('Galahad foi derrotado.');
                                return [3 /*break*/, 1];
                            }
                            paladino.validarAtaque();
                            dano = paladino.getDanoDeAtaque();
                            dragao.setPontosVida(Math.max(0, dragao.getPontosVida() - dano));
                            vencedorDoAtaque = paladino.getNome();
                            console.log("".concat(paladino.getNome(), " atacou causando ").concat(dano, " de dano."));
                            break;
                        }
                        case '8': {
                            if (paladino.getPontosVida() <= 0) {
                                console.log('Galahad foi derrotado e não pode ser curado.');
                                return [3 /*break*/, 1];
                            }
                            curandeiro.curar(paladino, 500);
                            break;
                        }
                        default:
                            console.log('Ação inválida. Tente novamente.');
                            return [3 /*break*/, 1];
                    }
                    if (dragao.getPontosVida() <= 0) {
                        return [3 /*break*/, 3];
                    }
                    heroisVivos = [mago, arqueiro, paladino].filter(function (heroi) { return heroi.getPontosVida() > 0; });
                    alvo = heroisVivos[Math.floor(Math.random() * heroisVivos.length)];
                    dragao.validarAtaque();
                    danoDragao = dragao.getDanoDeAtaque();
                    // Paladino reduz o dano recebido pela metade
                    if (alvo instanceof personagem_1.Paladino) {
                        alvo.receberDano(danoDragao);
                    }
                    else {
                        alvo.setPontosVida(Math.max(0, alvo.getPontosVida() - danoDragao));
                    }
                    console.log("".concat(dragao.getNome(), " atacou ").concat(alvo.getNome(), "."));
                    console.log('\n=== VIDA DOS PERSONAGENS ===');
                    console.log("".concat(mago.getNome(), ": ").concat(mago.getPontosVida()));
                    console.log("".concat(arqueiro.getNome(), ": ").concat(arqueiro.getPontosVida()));
                    console.log("".concat(paladino.getNome(), ": ").concat(paladino.getPontosVida()));
                    console.log("".concat(dragao.getNome(), ": ").concat(dragao.getPontosVida()));
                    return [3 /*break*/, 1];
                case 3:
                    if (dragao.getPontosVida() <= 0) {
                        console.log("\n".concat(dragao.getNome(), " foi derrotado por ").concat(vencedorDoAtaque, "!"));
                    }
                    else {
                        console.log('\nA equipe foi derrotada pelo Dragão!');
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function duelo(jogador1, jogador2) {
    return __awaiter(this, void 0, void 0, function () {
        var dano1, dano2, vencedor;
        return __generator(this, function (_a) {
            console.log('\n=== MODO DUELO ===');
            console.log("".concat(jogador1.getNome(), " VS ").concat(jogador2.getNome()));
            while (jogador1.getPontosVida() > 0 &&
                jogador2.getPontosVida() > 0) {
                jogador1.validarAtaque();
                dano1 = jogador1.getDanoDeAtaque();
                jogador2.setPontosVida(Math.max(0, jogador2.getPontosVida() - dano1));
                console.log("".concat(jogador1.getNome(), " atacou ").concat(jogador2.getNome(), " causando ").concat(dano1, " de dano."));
                if (jogador2.getPontosVida() <= 0) {
                    break;
                }
                jogador2.validarAtaque();
                dano2 = jogador2.getDanoDeAtaque();
                jogador1.setPontosVida(Math.max(0, jogador1.getPontosVida() - dano2));
                console.log("".concat(jogador2.getNome(), " atacou ").concat(jogador1.getNome(), " causando ").concat(dano2, " de dano."));
            }
            vencedor = jogador1.getPontosVida() > 0
                ? jogador1
                : jogador2;
            console.log("\n".concat(vencedor.getNome(), " venceu o Duelo!"));
            return [2 /*return*/];
        });
    });
}
function contraChefe() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('\n=== MODO CONTRA O CHEFE ===');
                    // O Dragão começa com mais vida neste modo
                    dragao.setPontosVida(5000);
                    console.log("".concat(dragao.getNome(), " apareceu como CHEFE!"));
                    console.log("Vida do Drag\u00E3o: ".concat(dragao.getPontosVida()));
                    return [4 /*yield*/, batalha(mago, dragao, arqueiro, curandeiro, paladino)];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
function selecionarModo() {
    return __awaiter(this, void 0, void 0, function () {
        var modo;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('\n=== ARENA DE BATALHA ===');
                    console.log('1 - Duelo');
                    console.log('2 - Equipes');
                    console.log('3 - Contra o Chefe');
                    return [4 /*yield*/, terminal.question('Escolha o modo de batalha: ')];
                case 1:
                    modo = _a.sent();
                    return [2 /*return*/, modo.trim()];
            }
        });
    });
}
// Cadastro dos personagens
var cadastro = new cadastro_1.Cadastro();
var mago = new personagem_1.Mago('Irene', 250);
var dragao = new personagem_1.Dragao('Dragão', 300);
var arqueiro = new personagem_1.Arqueiro('Robin');
var curandeiro = new personagem_1.Curandeiro('Merlin');
var paladino = new personagem_1.Paladino('Galahad');
try {
    cadastro.adicionar(mago);
    cadastro.adicionar(dragao);
    cadastro.adicionar(arqueiro);
    cadastro.adicionar(curandeiro);
    cadastro.adicionar(paladino);
}
catch (erro) {
    console.error('Erro no cadastro:', erro);
}
function iniciarJogo() {
    return __awaiter(this, void 0, void 0, function () {
        var modo, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, selecionarModo()];
                case 1:
                    modo = _b.sent();
                    _a = modo;
                    switch (_a) {
                        case '1': return [3 /*break*/, 2];
                        case '2': return [3 /*break*/, 4];
                        case '3': return [3 /*break*/, 6];
                    }
                    return [3 /*break*/, 8];
                case 2:
                    console.log('\nModo Duelo selecionado.');
                    return [4 /*yield*/, duelo(mago, arqueiro)];
                case 3:
                    _b.sent();
                    terminal.close();
                    return [3 /*break*/, 9];
                case 4:
                    console.log('\nModo Equipes selecionado.');
                    return [4 /*yield*/, batalha(mago, dragao, arqueiro, curandeiro, paladino)];
                case 5:
                    _b.sent();
                    return [3 /*break*/, 9];
                case 6:
                    console.log('\nModo Contra o Chefe selecionado.');
                    return [4 /*yield*/, contraChefe()];
                case 7:
                    _b.sent();
                    return [3 /*break*/, 9];
                case 8:
                    console.log('Opção inválida.');
                    _b.label = 9;
                case 9: return [2 /*return*/];
            }
        });
    });
}
void iniciarJogo().catch(console.error);
