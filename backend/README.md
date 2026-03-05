# Backend - Express + Sequelize + PostgreSQL

Estrutura em MVC por domínio (exemplo: `domain/user`).

## Stack

- Express
- Sequelize (`define`)
- PostgreSQL (`pg`)
- JWT (`jsonwebtoken`) com método de login (sem middleware de proteção de rotas)

## Estrutura

```text
backend/
  src/
    app.js
    server.js
    config/
      database.js
    db/
      index.js
    domain/
      user/
        controller/
          userController.js
        routes/
          userRoutes.js
        models/
          User.js
```

## Como executar

1. Copie `.env.example` para `.env`
2. Instale as dependências
3. Rode em modo desenvolvimento

```bash
npm install
npm run dev
```

## Endpoints de exemplo

- `GET /health`
- `GET /api/users`
- `POST /api/users` (body: `name`, `email`, `password`)
- `POST /api/users/login`

## Login

`POST /api/users/login`

Body de exemplo:

```json
{
  "email": "user@email.com",
  "password": "123456"
}
```
