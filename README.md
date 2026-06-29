# Desafio React

Aplicação desenvolvida como parte de um desafio técnico utilizando React, TypeScript, Vite, React Query e Material UI.

## Tecnologias

- React
- TypeScript
- Vite
- React Query (@tanstack/react-query)
- Material UI
- Axios
- Vitest
- Testing Library

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Acesse a pasta do projeto:

```bash
cd desafio-react
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=https://sua-api.com/api
```

Substitua o valor pela URL da API que será utilizada.

## Executando a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

## Executando os testes

Executar todos os testes:

```bash
npm run test
```

Executar em modo watch:

```bash
npm run test:watch
```

Gerar relatório de cobertura (caso configurado):

```bash
npm run test:coverage
```

## Estrutura do projeto

```
src
├── pages
│   ├── Dashboard
│   │   └── components
│   └── MoviesList
├── shared
│   ├── api
│   ├── components
│   ├── types
│   └── ...
└── ...
```

## Arquitetura

O projeto foi organizado seguindo uma separação de responsabilidades:

- **Pages**: organização das funcionalidades da aplicação.
- **Components**: componentes reutilizáveis compartilhados (`shared/components`) e componentes específicos de cada página (`pages/**/components`).
- **Hooks**: gerenciamento de estado e regras de negócio.
- **Services**: comunicação com a API.
- **Shared**: cliente HTTP, tipos e recursos compartilhados.

## Funcionalidades

- Dashboard com indicadores.
- Listagem paginada de filmes.
- Filtro por ano.
- Filtro por vencedor.
- Consumo da API utilizando React Query.
- Testes unitários para componentes, hooks e services.
