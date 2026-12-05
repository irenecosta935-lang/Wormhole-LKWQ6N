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
- **Resultado e validação:** Sugestões utilizadas como apoio à revisão das funcionalidades e conferidas durante a validação da aplicação.

**Exemplo 2 – Validação da aplicação**

- **Prompt:** "Sugira cenários para verificar se as funcionalidades de um jogo de batalha estão funcionando corretamente."
- **Resultado e validação:** Cenários utilizados como referência para a revisão e validação do comportamento da aplicação.

### Kaio Vinicius Oliveira dos Santos

**Exemplo 1 – Revisão da interface**

- **Prompt:** "Analise uma interface web de jogo de batalha e sugira melhorias na organização e na experiência de utilização."
- **Resultado e validação:** Sugestões utilizadas como referência na revisão da interface e verificadas na aplicação.

**Exemplo 2 – Validação dos modos de batalha**

- **Prompt:** "Quais cenários devem ser verificados para validar os diferentes modos de batalha de um jogo?"
- **Resultado e validação:** Sugestões utilizadas como apoio à revisão dos modos de batalha e à conferência dos resultados apresentados.


###👥 Contribuições da equipe
### Irene Maria Lopes da Costa
GitHub: [@irenecosta935-lang](https://github.com/irenecosta935-lang)

Responsável pelo desenvolvimento técnico principal do projeto, incluindo:
- Arquitetura e implementação das classes.
- Aplicação dos conceitos de encapsulamento, herança, polimorfismo e sobrescrita.
- Desenvolvimento dos personagens, habilidades e modos de batalha.
- Implementação da interface web.
- Tratamento de exceções e implementação dos testes.
- Integração entre backend e frontend.
- Documentação e publicação da aplicação no GitHub Pages.

### Alexandre Monteiro Rodrigues Coelho
GitHub: [@alexandremrc](https://github.com/alexandremrc)

- Colaboração na revisão das funcionalidades implementadas.
- Participação na validação dos resultados e do comportamento da aplicação.
- Identificação de possíveis melhorias.

### Kaio Vinicius Oliveira dos Santos
GitHub: [@Kvast23](https://github.com/Kvast23)

- Colaboração na revisão das funcionalidades implementadas.
- Participação na validação dos resultados e do comportamento da aplicação.
- Identificação de possíveis melhorias.tos, desenvolver soluções próprias e corrigir problemas encontrados durante a implementação.

**Exemplo 1 — Apoio ao aprendizado**

Utilização do ChatGPT para esclarecer dúvidas sobre Programação Orientada a Objetos em TypeScript, especialmente encapsulamento, herança, polimorfismo, getters, setters e sobrescrita de métodos. As explicações foram utilizadas para compreender os conceitos e aplicá-los gradualmente no projeto.

**Exemplo 2 — Apoio à resolução de problemas**

Utilização do ChatGPT para receber orientações sobre erros de programação, entender mensagens do compilador, revisar trechos de código, estruturar testes e integrar o backend com o frontend. As alterações foram realizadas, executadas e verificadas durante o desenvolvimento.

**Compromisso com a autoria:** a ferramenta foi utilizada como apoio, sem substituir o processo de aprendizagem e desenvolvimento. As decisões de implementação, alterações no código, execução dos testes e validação das funcionalidades foram conduzidas por Irene Maria Lopes da Costa.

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
- **Resultado e validação:** Sugestões utilizadas como apoio à revisão das funcionalidades e conferidas durante a validação da aplicação.

**Exemplo 2 – Validação da aplicação**
- **Prompt:** "Sugira cenários para verificar se as funcionalidades de um jogo de batalha estão funcionando corretamente."
- **Resultado e validação:** Cenários utilizados como referência para a revisão e validação do comportamento da aplicação.

### Kaio Vinicius Oliveira dos Santos

**Exemplo 1 – Revisão da interface**
- **Prompt:** "Analise uma interface web de jogo de batalha e sugira melhorias na organização e na experiência de utilização."
- **Resultado e validação:** Sugestões utilizadas como referência na revisão da interface e verificadas na aplicação.

**Exemplo 2 – Validação dos modos de batalha**
- **Prompt:** "Quais cenários devem ser verificados para validar os diferentes modos de batalha de um jogo?"
- **Resultado e validação:** Sugestões utilizadas como apoio à revisão dos modos de batalha e à conferência dos resultados apresentados.

## 🚀 Publicação

**Repositório GitHub:** https://github.com/irenecosta935-lang/Wormhole-LKWQ6N

**Aplicação publicada:** https://irenecosta935-lang.github.io/Wormhole-LKWQ6N/telaDeBatalha.html

O projeto foi publicado utilizando o GitHub Pages, com integração e automação de implantação por meio do GitHub Actions.

---

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos.

Projeto acadêmico desenvolvido para a disciplina de Programação Orientada a Objetos.