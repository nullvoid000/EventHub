# EventHub

O EventHub é uma aplicação web desenvolvida para o gerenciamento de eventos acadêmicos, permitindo o cadastro, consulta, edição e exclusão de eventos e categorias.

O projeto foi desenvolvido como atividade da disciplina de Desenvolvimento Web.

## Funcionalidades

- Cadastro, listagem, edição e exclusão de eventos.
- Cadastro, listagem, edição e exclusão de categorias.
- Associação de eventos às categorias.
- Armazenamento de dados no PostgreSQL.
- Interface web responsiva.

## Tecnologias utilizadas

- React
- Vite
- HTML, CSS e JavaScript
- Node.js
- Express
- PostgreSQL
- Axios

## Como executar o projeto

### 1. Banco de dados

Crie um banco de dados chamado `eventhub` no PostgreSQL e execute o código disponível em `database/schema.sql`.

### 2. Backend

Acesse a pasta backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` com base no `.env.example` e configure os dados de conexão com o PostgreSQL.

Execute:

```bash
node src/server.js
```

O backend estará disponível em http://localhost:3000.

### 3. Frontend

Em outro terminal, a partir da pasta principal do projeto, execute:

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173 no navegador.

## APIs RESTful

| Método | Rota | Operação |
|--------|------|----------|
| GET | /api/categorias | Listar categorias |
| POST | /api/categorias | Cadastrar categoria |
| PUT | /api/categorias/:id | Atualizar categoria |
| DELETE | /api/categorias/:id | Excluir categoria |
| GET | /api/eventos | Listar eventos |
| POST | /api/eventos | Cadastrar evento |
| PUT | /api/eventos/:id | Atualizar evento |
| DELETE | /api/eventos/:id | Excluir evento |

## Finalidade acadêmica

O projeto tem como objetivo aplicar os conhecimentos de desenvolvimento web, integração entre frontend e backend, APIs RESTful, operações CRUD e banco de dados relacional.