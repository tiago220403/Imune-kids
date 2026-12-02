# Imune-Kids

## Sobre o Projeto

Imune-Kids é uma aplicação desenvolvida com Ionic e Angular para auxiliar no acompanhamento da vacinação infantil. O aplicativo permite cadastrar crianças, visualizar a situação vacinal, consultar vacinas pendentes e acompanhar campanhas de vacinação.

O projeto demonstra desenvolvimento frontend com componentes reutilizáveis e serviços Angular. É um protótipo educacional: os perfis e estados vacinais são fictícios, inclusive os dados gerados aleatoriamente no cadastro. Não é um prontuário, fonte de orientação médica ou substituto da caderneta oficial de vacinação.

![Tela inicial do protótipo com dados fictícios](docs/mobile.png)

---

## Tecnologias Utilizadas

* Ionic Framework
* Angular
* TypeScript
* SCSS
* HTML

---

## Funcionalidades

### Crianças

* Cadastro de crianças
* Remoção de crianças
* Busca de crianças
* Estatísticas gerais
* Visualização de detalhes da criança

### Vacinação

* Status vacinal (Em dia, Pendente ou Atrasada)
* Barra de progresso vacinal
* Listagem de vacinas pendentes
* Catálogo de vacinas

### Campanhas

* Visualização de campanhas de vacinação
* Detalhes das campanhas disponíveis

---

## Estrutura do Projeto

### Services

* ChildService
* VaccineService
* CampaignService

### Componentes Reutilizáveis

* ChildCardComponent
* CampaignCardComponent
* StatusBadgeComponent
* ProgressBarComponent

---

## Como Executar

Clone o repositório:

```bash
git clone https://github.com/tiago220403/Imune-kids.git
cd Imune-kids
```

Instale as dependências:

```bash
npm ci
```

Execute o projeto:

```bash
npm start
```

Use Node.js 22 (versão 22.12 ou superior) e abra http://localhost:4200. Não é necessário instalar a CLI do Ionic globalmente.

Para compilar a versão de produção:

```bash
npm run build
```

Para executar a suíte Jasmine/Karma com Chrome instalado:

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

Os dados são mantidos em memória pelos serviços e voltam ao estado inicial ao recarregar a página. Não há cadastro de contas, backend ou persistência nesta versão.

## Validação

- Compilação de produção concluída com Node.js 22.20.0.
- Suíte Jasmine/Karma: 16 testes de criação de componentes e serviços passaram após corrigir a configuração dos componentes standalone e dos dados de teste. Essa suíte não substitui testes de ponta a ponta.
- A auditoria de dependências durante `npm ci` registrou alertas. Antes de uso em produção, revise e atualize as dependências em uma branch separada.

---

## Responsividade

A aplicação foi desenvolvida para funcionar em dispositivos móveis, tablets e navegadores desktop.

---

## Melhorias Futuras

* Integração com Firebase Firestore
* Persistência de dados
* Autenticação de usuários
* Notificações de campanhas
* Histórico completo de vacinação

---

## Autor

Desenvolvido por Tiago Portela Sabonário.

