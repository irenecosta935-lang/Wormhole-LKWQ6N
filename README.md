# ⚔️ WORMHOLE – ARENA DE BATALHA

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos, utilizando TypeScript, HTML e CSS.

## Identificação

- **Projeto:** Wormhole – Arena de Batalha 2.0
- **Instituição:** Instituto Federal do Piauí (IFPI)
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Disciplina:** Programação Orientada a Objetos
- **Professor:** Ely
- **Integrantes:**
  - Irene Maria Lopes da Costa – `irenecosta935-lang`
  - Alexandre Monteiro Rodrigues Coelho – `alexandremrc`
  - Kaio Vinicius Oliveira dos Santos – `Kvast23`

## 🎮 Sobre o projeto

Wormhole – Arena de Batalha é um jogo de combate com personagens de fantasia medieval. O jogador pode escolher personagens, formar equipes e enfrentar adversários em diferentes modos de batalha.

## 🏆 Modos de batalha

- **Duelo:** combate entre dois personagens.
- **Equipes:** batalha entre duas equipes com dois personagens cada.
- **Contra o Chefe:** enfrentamento de um Dragão com 5.000 pontos de vida.

## 🧙 Personagens

- Irene – Mago.
- Robin – Arqueiro.
- Merlin – Curandeiro.
- Galahad – Paladino.
- Dragão – Chefe.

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

## Diferenciais criativos

O projeto apresenta uma temática medieval de fantasia, com personagens que possuem habilidades próprias e diferentes estratégias de combate.

Entre os diferenciais estão:

- **Dragão como chefe de batalha:** adversário especial com maior resistência.
- **Ataque crítico do Arqueiro:** possibilidade de causar dano adicional.
- **Cura do Curandeiro:** recuperação dos pontos de vida de aliados.
- **Defesa do Paladino:** habilidade especial para reduzir o dano recebido.
- **Três modos de batalha:** Duelo, Equipes e Chefe, proporcionando diferentes experiências de combate.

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

O projeto utiliza:

- Encapsulamento.
- Herança.
- Polimorfismo.
- Sobrescrita de métodos (override).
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

Acesse o endereço apresentado no terminal e abra a página `telaDeBatalha.html`, conforme a configuração do projeto.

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

A equipe utilizou o ChatGPT como ferramenta de apoio durante o desenvolvimento, revisão e validação do projeto. As sugestões foram analisadas, testadas e ajustadas conforme as necessidades da aplicação.

### Irene Maria Lopes da Costa

**Exemplo 1 – Implementação de POO**

- **Prompt:** "Analise esta hierarquia de classes em TypeScript e me oriente na aplicação de herança, encapsulamento, polimorfismo e sobrescrita de métodos."
- **Resultado e validação:** Orientações utilizadas na organização das classes e na aplicação dos conceitos de POO. As alterações foram compiladas e testadas.

**Exemplo 2 – Exceções e testes**

- **Prompt:** "Ajude a identificar erros no tratamento de exceções e a criar cenários de testes para as regras de batalha."
- **Resultado e validação:** Orientações utilizadas na correção das exceções e na elaboração dos testes, com validação por execução.

### Alexandre Monteiro Rodrigues Coelho

**Exemplo 1 – Revisão das funcionalidades**

- **Prompt:** "Analise as funcionalidades de um jogo de batalha em TypeScript e identifique possíveis problemas nas regras de combate."
- **Resultado e validação:** Sugestões utilizadas como apoio à revisão das