# Escopo do projeto

Para a implementação deste projeto vamo precisar usar as seguintes tecnologias:

- Node.js para fornecer a possibilidade de executar JS em um servidor
- Express.js para criar rotas de api
- Dotenv para criarmos configurações com mais facilidade e segurança
- Nodemon para termos mais produtividade em nosso ambiente de desenvolvimento
- MySQL para persistência de dados
- Sequelize para termos mais produtividade ao lidar com o banco de dados
- JWT para adicionar segurança e limitar o acesso nas rotas de API
- JEST para nos ajudar a testar e manter a qualidade do código

## Estrutura de diretório

```
project-root/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
├── tests/
├── .env
├── .gitignore
└── package.json
```

## Response status code

- 200 OK
  - Indica que a API REST executou com êxito qualquer ação solicitada pelo cliente
  - Ao contrário do código de status 204, uma 200 deve incluir um corpo de resposta
- 201 CREATED
  - Indica que a requisição foi bem sucedida e que um novo recurso foi criado
- 204 No content
  - O código de status 204 geralmente é enviado em resposta a uma solicitação PUT ou DELETE quando a API se recusa a retornar qualquer corpo de mensagem no response
  - A resposta 204 NÃO DEVE incluir um corpo de mensagem
- 400 Bad Request
  - Indica que o servidor não pode ou não irá processar a requisição devido a alguma coisa que foi entendida como um erro do cliente
- 401 Unauthorized
  - Indica que a solicitação não foi aplicada porque não possui credenciais de autenticação válidas para o recurso de destino
- 404 Not Found
  - Indica que o servidor não conseguiu encontrar o recurso solicitado

## Seção 01 - Implementar o banco de dados da aplicação

### Requisito 01 - Criar a tabela de usuários

A tabela deve conter as colunas a seguir:

- id: INTEGER, chave primária, auto incremento
- firstname: STRING, obrigatório
- surname: STRING, obrigatório
- email: STRING, obrigatório
- password: STRING, obrigatório (hash bcrypt)

Use `timestamps: true` para gerar `created_at` e `updated_at`.

### Requisito 02 - Criar a tabela de categorias

A tabela deve conter as colunas a seguir:

- id: INTEGER, chave primária, auto incremento
- name: STRING, obrigatório
- slug: STRING, obrigatório
- use_in_menu: BOOLEAN, opcional, padrão 0

Use `timestamps: true` para gerar `created_at` e `updated_at`.

### Requisito 03 - Criar a tabela de produtos

A tabela deve conter as colunas a seguir:

- id: INTEGER, chave primária, auto incremento
- enabled: BOOLEAN, opcional, padrão 0
- name: STRING, obrigatório
- slug: STRING, obrigatório
- use_in_menu: BOOLEAN, opcional, padrão 0
- stock: INTEGER, opcional, padrão 0
- description: STRING, opcional
- price: FLOAT, obrigatório
- price_with_discount: FLOAT, obrigatório

Use `timestamps: true` para gerar `created_at` e `updated_at`.

### Requisito 04 - Criar a tabela de imagens do produto

A tabela deve conter as colunas a seguir:

- id: INTEGER, chave primária, auto incremento
- product_id: INTEGER, chave estrangeira
- enabled: BOOLEAN, opcional, padrão 0
- path: STRING, obrigatório

### Requisito 05 - Criar a tabela de opções do produto

A tabela deve conter as colunas a seguir:

- id: INTEGER, chave primária, auto incremento
- product_id: INTEGER, obrigatório, chave estrangeira
- title: STRING, obrigatório
- shape: ENUM (square, circle), opcional, padrão square
- radius: INTEGER, opcional, padrão 0
- type: ENUM (text, color), opcional, padrão text
- values: STRING, obrigatório (valores separados por vírgula)

### Requisito 06 - Criar a tabela de produtos e categoria

A tabela deve conter as colunas a seguir:

- product_id: INTEGER, obrigatório, chave estrangeira
- category_id: INTEGER, obrigatório, chave estrangeira

## Seção 02 - Implementar endpoints para o CRUD de usuarios

### Requisito 01 - Criar endpoint para obter informações do usuário pelo ID

- GET /v1/user/:id

Response body

```json
{
  "id": 1,
  "firstname": "user firstname",
  "surname": "user surname",
  "email": "user@mail.com"
}
```

Response Status Code

- 200 OK
- 404 Not Found

### Requisito 02 - Criar endpoint de cadastro de usuário

- POST /v1/user

Headers

- Content-type: application/json

Payload

```json
{
  "firstname": "user firstname",
  "surname": "user surname",
  "email": "user@mail.com",
  "password": "123@123",
  "confirmPassword": "123@123"
}
```

Response Status Code

- 201 Created
- 400 Bad Request

### Requisito 04 - Criar endpoint atualizar usuário

- PUT /v1/user/:id

Headers

- Content-type: application/json

Payload

```json
{
  "firstname": "user firstname",
  "surname": "user surname",
  "email": "user@mail.com"
}
```

Response Status Code

- 204 No Content
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found

### Requisito 05 - Criar endpoint de deletar usuário

- DELETE /v1/user/:id

Headers

- Content-type: application/json

Response Status Code

- 204 No Content
- 401 Unauthorized
- 404 Not Found

## Seção 03 - Implementar endpoints para o CRUD de categorias

### Requisito 01 - Criar endpoint para obter uma lista de categorias

- GET /v1/category/search

Query params

- limit=-1
- page=1
- fields=name,slug
- use_in_menu=true

Response body

```json
{
  "data": [
    {
      "id": 1,
      "name": "Shoes",
      "slug": "shoes",
      "use_in_menu": true
    }
  ],
  "total": 10,
  "limit": -1,
  "page": 1
}
```

Response Status Code

- 200 OK
- 400 Bad Request

### Requisito 02 - Criar endpoint para obter informações da categoria pelo ID

- GET /v1/category/:id

Response body

```json
{
  "id": 1,
  "name": "Shoes",
  "slug": "shoes",
  "use_in_menu": true
}
```

Response Status Code

- 200 OK
- 404 Not Found

### Requisito 03 - Criar endpoint de cadastro de categoria

- POST /v1/category

Headers

- Content-type: application/json

Payload

```json
{
  "name": "Shoes",
  "slug": "shoes",
  "use_in_menu": true
}
```

Response Status Code

- 201 Created
- 400 Bad Request
- 401 Unauthorized

### Requisito 04 - Criar endpoint de atualização de categoria

- PUT /v1/category/:id

Headers

- Content-type: application/json

Payload

```json
{
  "name": "Shoes",
  "slug": "shoes",
  "use_in_menu": true
}
```

Response Status Code

- 204 No Content
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found

### Requisito 05 - Criar endpoint de deletar categoria

- DELETE /v1/category/:id

Headers

- Content-type: application/json

Response Status Code

- 204 No Content
- 401 Unauthorized
- 404 Not Found

## Seção 04 - Implementar endpoints para o CRUD de produtos

### Requisito 01 - Criar endpoint para obter uma lista de produtos

- GET /v1/product/search

Query params

- limit=30
- page=2
- fields=name,images,price
- match=Tênis
- category_ids=15,24
- price-range=100-200
- option[45]=GG,PP

Response body

```json
{
  "data": [
    {
      "id": 1,
      "enabled": true,
      "name": "Produto 01",
      "slug": "produto-01",
      "stock": 10,
      "description": "Descrição do produto 01",
      "price": 119.90,
      "price_with_discount": 99.90,
      "category_ids": [1, 15, 24, 68],
      "images": [
        {
          "id": 1,
          "content": "https://store.com/media/product-01/image-01.png"
        }
      ],
      "options": [
        {
          "id": 1
        }
      ]
    }
  ],
  "total": 120,
  "limit": 12,
  "page": 1
}
```

Response Status Code

- 200 OK
- 400 Bad Request

### Requisito 02 - Criar endpoint para obter informações do produto pelo ID

- GET /v1/product/:id

Response body

```json
{
  "id": 1,
  "enabled": true,
  "name": "Produto 01",
  "slug": "product-01",
  "stock": 10,
  "description": "Descrição do produto 01",
  "price": 119.90,
  "price_with_discount": 99.90,
  "category_ids": [1, 15, 24, 68],
  "images": [
    {
      "id": 1,
      "content": "https://store.com/media/product-01/image-01.png"
    }
  ],
  "options": [
    {
      "id": 1
    }
  ]
}
```

Response Status Code

- 200 OK
- 404 Not Found

### Requisito 03 - Criar endpoint de criação de produto

- POST /v1/product

Headers

- Content-type: application/json

Payload

```json
{
  "enabled": true,
  "name": "Produto 01",
  "slug": "produto-01",
  "stock": 10,
  "description": "Descrição do produto 01",
  "price": 119.90,
  "price_with_discount": 99.90,
  "category_ids": [1, 15, 24, 68],
  "images": [
    {
      "type": "image/png",
      "content": "base64 da imagem 1"
    }
  ],
  "options": [
    {
      "title": "Cor",
      "shape": "square",
      "radius": "4px",
      "type": "text",
      "value": ["PP", "GG", "M"]
    }
  ]
}
```

Response Status Code

- 201 Created
- 400 Bad Request
- 401 Unauthorized

### Requisito 04 - Criar endpoint de atualização de produto

- PUT /v1/product/:id

Headers

- Content-type: application/json

Payload

```json
{
  "enabled": true,
  "name": "Produto 01 atualizado",
  "slug": "produto-01-atualizado",
  "stock": 20,
  "description": "Descrição do produto 01 atualizado",
  "price": 49.9,
  "price_with_discount": 0,
  "category_ids": [1, 15, 24, 68],
  "images": [
    {
      "type": "image/png",
      "content": "base64 da imagem 1"
    }
  ],
  "options": [
    {
      "id": 1,
      "deleted": true
    }
  ]
}
```

Response Status Code

- 204 No Content
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found

### Requisito 05 - Criar endpoint de atualização de produto

- DELETE /v1/product/:id

Headers

- Content-type: application/json

Response Status Code

- 204 No Content
- 401 Unauthorized
- 404 Not Found

## Seção 05 - Implementar e validar token JWT

### Requisito 01 - Criar endpoint de geração do token JWT

- POST /v1/user/token

Headers

- Content-type: application/json

Payload

```json
{
  "email": "user@mail.com",
  "password": "123@123"
}
```

Response body

```json
{
  "token": "<JWT>"
}
```

Response Status Code

- 200 OK
- 400 Bad Request

### Requisito 02 - Validar token nos métodos POST, PUT e DELETE

Todos os endpoints POST, PUT e DELETE devem conter o cabeçalho `Authorization: Bearer <jwt>`, caso contrario a requisição deve ser rejeitada com o status code 400 Bad Request.
# backend-projeto
