
# Entrelinhas

O **Entrelinhas** é uma aplicação web desenvolvida para organizar e acompanhar experiências de leitura. A plataforma permite que os usuários gerenciem seus livros, acompanhem seu progresso de leitura e registrem frases e comentários importantes.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Cadastro, edição, consulta e exclusão de livros.
- Organização de uma biblioteca pessoal.
- Acompanhamento do progresso de leitura.
- Atualização do status de leitura.
- Registro de frases, páginas e comentários.
- Gerenciamento de anotações vinculadas aos livros.
- Proteção de rotas por autenticação.

## Tecnologias utilizadas

### Frontend
- Next.js
- React
- TypeScript
- Zod

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- JSON Web Token (JWT)
- bcrypt

## Estrutura do projeto

```text
Entrelinhas/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── controller/
│       ├── middleware/
│       ├── prisma/
│       ├── routes/
│       ├── services/
│       └── tipos/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── componentes/
│       ├── services/
│       └── tipos/
│
├── README.md
├── .gitignore
├── LICENSE
└── README.md
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm

### 1. Clonar o repositório

```bash
git clone https://github.com/clarahgs/Entrelinhas.git
cd Entrelinhas
```

### 2. Configurar o backend

Entre na pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo de variáveis de ambiente:

```bash
cp .env.example .env
```

Configure o arquivo `.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta"
```

Gere uma chave secreta para o JWT:

```bash
openssl rand -hex 32
```

Copie o resultado para `JWT_SECRET`.

Gere o Prisma Client:

```bash
npx prisma generate
```

Aplique as migrations:

```bash
npx prisma migrate deploy
```

Inicie o servidor:

```bash
npm run dev
```

O backend estará disponível em:

http://localhost:3001

### 3. Configurar o frontend

Abra outro terminal e entre na pasta do projeto:


```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo de variáveis de ambiente:

```bash
cp .env.example .env.local
```

Configure:

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

Inicie o frontend:

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

## Banco de dados

O projeto utiliza SQLite com Prisma ORM.

Os modelos principais são:

- **User:** armazena os dados dos usuários.
- **Livro:** armazena os livros cadastrados e seus dados de leitura.
- **Frase:** armazena frases e comentários associados aos livros.

As migrations estão disponíveis em `backend/prisma/migrations/`.

## Autenticação

A autenticação utiliza JSON Web Token (JWT), com armazenamento do token em cookie HTTP-only.

As senhas são protegidas utilizando bcrypt.

## Desenvolvimento

O projeto está dividido em duas aplicações independentes:

- `frontend/`: interface e interação com o usuário.
- `backend/`: API, autenticação, regras de negócio e persistência de dados.

Para executar a aplicação completa, os dois servidores devem estar ativos simultaneamente.

---

Desenvolvido como projeto acadêmico.
