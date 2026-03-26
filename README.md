# Backend Projeto

Autor: Kauan Bastos Mendes

## Requisitos

- Node.js 18+
- NPM
- Banco Postgres (Supabase ou local)

## Configuracao rapida

1. Instale as dependencias:
```bash
npm install
```

2. Configure o arquivo `.env`:

Exemplo:
```
PORT=3001
DB_SYNC=false
JWT_SECRET=sua_chave
JWT_EXPIRES_IN=1d
DB_DIALECT=postgres
DB_SSL=true
DATABASE_URL=postgresql://postgres:SUA_SENHA@SEU_HOST:5432/postgres
```

3. Rode as migrations:
```bash
npm run db:migrate
```

4. Inicie o servidor:
```bash
npm run dev
```

## Swagger

Acesse:

`http://localhost:3001/api-docs`

## Como testar

Rodar testes:
```bash
npm test
```

## Endpoints principais

- `POST /v1/user` cria usuario
- `POST /v1/user/token` gera token JWT
- `GET /v1/user/:id` busca usuario
- `POST /v1/category` cria categoria
- `GET /v1/category/search` lista categorias
- `POST /v1/product` cria produto
- `GET /v1/product/search` lista produtos

## Observacoes

- Para rotas protegidas, use `Authorization: Bearer <token>`.
- Se quiser sincronizar automaticamente o banco ao iniciar, defina `DB_SYNC=true`.
