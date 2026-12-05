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

Os arquivos estão disponíveis na pasta `documentacao`:

- `mermaid-diagram-2026-12-05-160414.png` – versão em imagem.
- `mermaid-diagram-2026-12-05-160416.mmd` – arquivo editável do diagrama.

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
├── documentacao/
│   ├── mermaid-diagram-2026-12-05-160414.png
│   └── mermaid-diagram-2026-12-05-160416.mmd
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.js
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

Acesse o endereço apresentado no terminal e abra a página `telaDeBatalha.html`.

### 3. Gerar a versão de produção

```bash
npm run build
```

### 4. Visualizar a versão de produção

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

Os cinco testes foram executados e aprovados.

Para executar os testes:

```bash
cd backend
tsc personagem.ts cadastro.ts excecoes.ts testes.ts
node testes.js
```

## 👥 Equipe e contribuições

**Irene Maria Lopes da Costa**
- Desenvolvimento principal do projeto em TypeScript.
- Implementação das classes, herança, encapsulamento e polimorfismo.
- Desenvolvimento das regras e dos modos de batalha.
- Construção da interface web.
- Implementação e execução dos testes.
- Elaboração da documentação e do diagrama UML.
- Configuração e integração do projeto com Git e GitHub.

**Kaio Vinicius Oliveira dos Santos**
- Participação no planejamento inicial do projeto.
- Discussão da proposta e das funcionalidades da Arena de Batalha.
- Participação nas definições iniciais das regras do jogo.

**Alexandre Monteiro Rodrigues Coelho**
- Participação no planejamento inicial do projeto.
- Discussão da proposta e das funcionalidades da Arena de Batalha.
- Participação nas definições iniciais das regras do jogo.

## 🤖 Utilização de Inteligência Artificial

Durante o desenvolvimento, Irene Maria Lopes da Costa utilizou o ChatGPT como ferramenta de apoio ao aprendizado, à pesquisa e à resolução de dúvidas.

A inteligência artificial não foi utilizada para solicitar a elaboração do trabalho completo ou simplesmente copiar códigos prontos. Seu uso ocorreu de forma orientada, buscando compreender os conceitos, desenvolver soluções próprias e corrigir problemas encontrados durante a implementação.

**Exemplo 1 — Apoio ao aprendizado**

Utilização do ChatGPT para esclarecer dúvidas sobre Programação Orientada a Objetos em TypeScript, especialmente encapsulamento, herança, polimorfismo, getters, setters e sobrescrita de métodos. As explicações foram utilizadas para compreender os conceitos e aplicá-los gradualmente no projeto.

**Exemplo 2 — Apoio à resolução de problemas**

Utilização do ChatGPT para receber orientações sobre erros de programação, entender mensagens do compilador, revisar trechos de código, estruturar testes e integrar o backend com o frontend. As alterações foram realizadas, executadas e verificadas durante o desenvolvimento.

**Compromisso com a autoria:** a ferramenta foi utilizada como apoio, sem substituir o processo de aprendizagem e desenvolvimento. As decisões de implementação, alterações no código, execução dos testes e validação das funcionalidades foram conduzidas por Irene Maria Lopes da Costa.

## 🚀 Publicação

**Repositório GitHub:** https://github.com/irenecosta935-lang/Wormhole-LKWQ6N

**Aplicação publicada:** https://irenecosta935-lang.github.io/Wormhole-LKWQ6N/telaDeBatalha.html

O projeto foi publicado utilizando o GitHub Pages, com integração e automação de implantação por meio do GitHub Actions.

---

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos.

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos.