# ⚔️ WORMHOLE – ARENA DE BATALHA

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos, utilizando TypeScript, HTML, CSS e JavaScript.

## Identificação

- **Projeto:** Wormhole – Arena de Batalha 2.0
- **Instituição:** Instituto Federal do Piauí (IFPI)
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Disciplina:** Programação Orientada a Objetos
- **Professor:** Ely

**Integrantes:**
- Irene Maria Lopes da Costa – `irenecosta935-lang`
- Alexandre Monteiro Rodrigues Coelho – `alexandremrc`
- Kaio Vinicius Oliveira dos Santos – `Kvast23`

## 🎮 Sobre o projeto

Wormhole – Arena de Batalha é um jogo de combate com personagens de fantasia medieval. O jogador pode escolher personagens, formar equipes e enfrentar adversários em diferentes modos de batalha.

O projeto foi desenvolvido com o objetivo de aplicar conceitos de Programação Orientada a Objetos na construção de um jogo, integrando lógica de batalha e interface web.

## 🏆 Modos de batalha

O jogo possui três modos:

- **Duelo:** combate entre dois personagens.
- **Equipes:** batalha entre duas equipes com dois personagens cada.
- **Contra o Chefe:** enfrentamento de um Dragão com 5.000 pontos de vida.

## 🧙 Personagens

- **Irene – Mago:** utiliza ataques mágicos.
- **Robin – Arqueiro:** realiza ataques com flechas e pode causar dano crítico.
- **Merlin – Curandeiro:** recupera pontos de vida dos aliados.
- **Galahad – Paladino:** possui habilidade especial de defesa.
- **Dragão – Chefe:** adversário especial com maior resistência.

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
- Seleção dos modos de batalha.
- Exibição dos resultados dos combates.

## 🌟 Diferenciais criativos

O projeto apresenta uma temática medieval de fantasia, com personagens que possuem habilidades próprias e diferentes estratégias de combate.

Entre os diferenciais estão:

- **Dragão como chefe de batalha:** adversário especial com maior resistência.
- **Ataque crítico do Arqueiro:** possibilidade de causar dano adicional.
- **Cura do Curandeiro:** recuperação dos pontos de vida de aliados.
- **Defesa do Paladino:** habilidade especial para reduzir o dano recebido.
- **Três modos de batalha:** Duelo, Equipes e Chefe, proporcionando diferentes experiências de combate.
- **Cenário medieval:** imagem de fundo que contribui para a ambientação visual do jogo.

Essas funcionalidades ampliam as possibilidades estratégicas e tornam as batalhas mais dinâmicas.

## 🛠️ Tecnologias utilizadas

- TypeScript
- HTML5
- CSS3
- JavaScript
- Node.js
- Vite
- Git e GitHub

## 🧩 Conceitos de Programação Orientada a Objetos

O projeto utiliza os seguintes conceitos:

- **Encapsulamento:** proteção dos atributos das classes.
- **Herança:** utilização de classes derivadas a partir de uma classe base.
- **Polimorfismo:** especialização de comportamentos dos personagens.
- **Sobrescrita de métodos (override):** redefinição de comportamentos nas subclasses.
- **Construtores e `super`:** inicialização e reutilização de características da classe base.
- **Getters e setters:** acesso e controle dos atributos.
- **Classes e subclasses:** organização dos personagens e suas especializações.
- **Tratamento de exceções:** identificação e tratamento de situações inválidas.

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
│   ├── style.css
│   └── arena-medieval.png
├── documentacao/
│   ├── mermaid-diagram-2026-12-05-160414.png
│   └── mermaid-diagram-2026-12-05-160416.mmd
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.js
```

## ▶️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/irenecosta935-lang/Wormhole-LKWQ6N.git
```

### 2. Entrar na pasta do projeto

```bash
cd Wormhole-LKWQ6N
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse o endereço apresentado no terminal e abra a página `telaDeBatalha.html`, conforme a configuração do projeto.

### 5. Gerar a versão de produção

```bash
npm run build
```

### 6. Visualizar a versão de produção

```bash
npm run preview
```

## 🧪 Testes automatizados

O projeto possui cinco testes automatizados para verificar:

1. Ataque mágico.
2. Ataque do Arqueiro.
3. Cura do Curandeiro.
4. Defesa do Paladino.
5. Cadastro de personagens duplicados.

Os cinco testes foram executados e aprovados.

Para executar os testes, entre na pasta `backend`:

```bash
cd backend
npx tsx testes.ts
```

## 👥 Contribuições da equipe

**Irene Maria Lopes da Costa – `irenecosta935-lang`**

- Responsável pelo desenvolvimento técnico do projeto.
- Implementação das classes, herança, polimorfismo e encapsulamento.
- Desenvolvimento dos personagens, habilidades e modos de batalha.
- Implementação das exceções e dos testes automatizados.
- Desenvolvimento da interface web e integração entre backend e frontend.
- Documentação, configuração do GitHub e publicação da aplicação.
- Realizou os commits registrados no histórico do repositório.

**Alexandre Monteiro Rodrigues Coelho – `alexandremrc`**

- Integrante da equipe.
- Participação em revisões e validações do projeto, conforme as atividades efetivamente realizadas.

**Kaio Vinicius Oliveira dos Santos – `Kvast23`**

- Integrante da equipe.
- Participação em revisões e validações do projeto, conforme as atividades efetivamente realizadas.

**Observação:** O histórico do GitHub registra os commits técnicos realizados por Irene Maria Lopes da Costa. A autoria das alterações foi mantida conforme o histórico real do repositório.

## 🤖 Utilização de Inteligência Artificial

O ChatGPT foi utilizado como ferramenta de apoio ao desenvolvimento, esclarecimento de dúvidas, revisão de código e resolução de problemas durante a construção do projeto.

As sugestões foram analisadas, aplicadas quando pertinentes e verificadas por meio de compilação, execução e testes.

### Irene Maria Lopes da Costa

**Exemplo 1 – Implementação de POO**

- **Prompt:** "Analise esta hierarquia de classes em TypeScript e me oriente na aplicação de herança, encapsulamento, polimorfismo e sobrescrita de métodos."
- **Resultado e validação:** Orientações utilizadas na organização das classes e na aplicação dos conceitos de POO. As alterações foram compiladas e testadas.

**Exemplo 2 – Exceções e testes**

- **Prompt:** "Ajude a identificar erros no tratamento de exceções e a criar cenários de testes para as regras de batalha."
- **Resultado e validação:** Orientações utilizadas na correção das exceções e na elaboração dos testes, com validação por execução.

## 🌐 Publicação

O projeto foi publicado utilizando o GitHub Pages.

- **Repositório:** https://github.com/irenecosta935-lang/Wormhole-LKWQ6N
- **Aplicação publicada:** https://irenecosta935-lang.github.io/Wormhole-LKWQ6N/telaDeBatalha.html

## ✅ Considerações finais

O desenvolvimento do Wormhole – Arena de Batalha permitiu aplicar, na prática, conceitos de Programação Orientada a Objetos, organização de código, tratamento de exceções, testes automatizados e integração entre tecnologias web.

O resultado é uma aplicação de batalha medieval com personagens, habilidades especiais e diferentes modos de combate, disponibilizada para acesso por meio do GitHub Pages.
