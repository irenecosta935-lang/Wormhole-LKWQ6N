# ⚔️ WORMHOLE – ARENA DE BATALHA

Projeto desenvolvido para a disciplina de **Programação Orientada a Objetos**, utilizando TypeScript, HTML e CSS.

## 🎮 Sobre o projeto

Wormhole – Arena de Batalha é um jogo de combate com personagens de fantasia medieval. O jogador pode escolher personagens, formar equipes e enfrentar adversários em diferentes modos de batalha.

## 🏆 Modos de batalha

- **Duelo:** combate entre dois personagens.
- **Equipes:** batalha entre duas equipes com dois personagens cada.
- **Contra o Chefe:** enfrentamento de um Dragão com 5.000 pontos de vida.

## 🧙 Personagens

- Irene – Mago
- Robin – Arqueiro
- Merlin – Curandeiro
- Galahad – Paladino
- Dragão – Chefe

## ⚔️ Funcionalidades

- Ataque mágico.
- Ataque físico.
- Ataque com flecha e possibilidade de dano crítico.
- Cura de personagens.
- Defesa especial do Paladino.
- Contra-ataques.
- Controle de pontos de vida.
- Cadastro e validação de personagens.
- Tratamento de exceções personalizadas.

## 🛠️ Tecnologias utilizadas

- TypeScript
- HTML5
- CSS3
- JavaScript
- Node.js
- Vite
- Git e GitHub

## 🧩 Conceitos de Programação Orientada a Objetos

O projeto utiliza:

- Encapsulamento.
- Herança.
- Polimorfismo.
- Sobrescrita de métodos (`override`).
- Construtores e `super`.
- Getters e setters.
- Classes e subclasses.
- Tratamento de exceções.

## 📐 Diagrama de Classes UML

O projeto possui um diagrama de classes UML que representa a estrutura das classes, seus atributos, métodos e relacionamentos, incluindo herança e associação.

O diagrama está disponível na pasta `documentacao`:

- `diagrama-classes.png` – versão em imagem.
- `diagrama-classes.mmd` – arquivo editável do diagrama.

## 📁 Organização do projeto

```text
Wormhole LKWQ6N/
├── backend/
│   ├── batalha.ts
│   ├── cadastro.ts
│   ├── excecoes.ts
│   ├── personagem.ts
│   └── testes.ts
├── frontend/
│   ├── telaDeBatalha.html
│   ├── script.js
│   └── style.css
├── dist/
├── package.json
├── vite.config.js
└── tsconfig.json
```

## ▶️ Como executar o projeto

### 1. Instalar as dependências

```bash
npm install
```

### 2. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

### 3. Abrir no navegador

Acesse o endereço apresentado no terminal e abra a página `telaDeBatalha.html`.

### 4. Gerar a versão de produção

```bash
npm run build
```

### 5. Visualizar a versão de produção

```bash
npm run preview
```

## 🧪 Testes

O projeto possui cinco testes automatizados para verificar:

1. Ataque mágico.
2. Ataque do Arqueiro.
3. Cura do Curandeiro.
4. Defesa do Paladino.
5. Cadastro de personagens duplicados.

Todos os cinco testes foram executados e aprovados.

Para executar:

```bash
cd backend
tsc personagem.ts cadastro.ts excecoes.ts testes.ts
node testes.js
```

## 👥 Equipe

**Integrantes:**
- [Nome do integrante 1]
- [Nome do integrante 2]
- [Nome do integrante 3]

## 🤖 Utilização de Inteligência Artificial

A inteligência artificial foi utilizada como ferramenta de apoio durante o desenvolvimento, principalmente para:

- Esclarecimento de dúvidas sobre TypeScript e Programação Orientada a Objetos.
- Orientação na identificação e correção de erros.
- Apoio na organização e validação dos testes.
- Orientação na integração entre backend e frontend.

As implementações foram realizadas, executadas e verificadas pela equipe.

## 🚀 Publicação

**Repositório GitHub:** [Inserir link do repositório]

**Aplicação publicada:** [Inserir link da aplicação]

---

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos.