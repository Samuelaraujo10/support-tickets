# Support Tickets API

API REST desenvolvida em **Node.js puro** (sem frameworks externos) para gerenciamento de tickets de suporte técnico. O projeto implementa um servidor HTTP nativo com roteamento dinâmico, extração de parâmetros de rota e query params, middleware de parsing JSON e persistência local em arquivo JSON.

## Tecnologias

- [Node.js](https://nodejs.org/) (módulos nativos `node:http`, `node:fs/promises`, `node:crypto`)
- JavaScript (ES Modules)

## Estrutura do Projeto

```text
support-tickets/
├── package.json
└── src/
    ├── server.js                        # Inicialização do servidor HTTP (porta 3333)
    ├── controllers/
    │   └── tickets/
    │       ├── create.js                # Criação de ticket (POST)
    │       ├── index.js                 # Listagem e filtro por status (GET)
    │       ├── update.js                # Atualização de dados do ticket (PUT)
    │       ├── updateStatus.js          # Fechamento de ticket com solução (PATCH)
    │       └── remove.js                # Remoção de ticket (DELETE)
    ├── database/
    │   ├── database.js                  # Camada de persistência em arquivo JSON
    │   └── db.json                      # Arquivo gerado automaticamente em execução
    ├── middlewares/
    │   ├── jsonHandler.js               # Leitura do corpo da requisição e header JSON
    │   └── routeHandler.js              # Correspondência de rotas, params e query params
    ├── routes/
    │   ├── index.js                     # Compilação das rotas com regex
    │   └── tickets.js                   # Definição das rotas de tickets
    └── utils/
        ├── extractQueryParams.js        # Conversão de query string em objeto
        └── parseRoutePath.js            # Conversão de caminhos com :param em RegExp
```

## Como Executar

### Pré-requisitos

- Node.js v18+ (recomendado v22+)

### Rodando o servidor

```bash
npm run dev
```

O servidor será iniciado em `http://localhost:3333` com hot-reload (`node --watch`).

## Endpoints da API

Base URL: `http://localhost:3333`

### 1. Criar um ticket

- **Método:** `POST`
- **Rota:** `/tickets`
- **Body (JSON):**

```json
{
  "equipment": "Computador",
  "description": "Computador não liga.",
  "user_name": "José"
}
```

- **Resposta:** `201 Created`

```json
{
  "id": "80ede5d8-8cec-481e-b2cf-dabaf9fcfd17",
  "equipment": "Computador",
  "description": "Computador não liga.",
  "user_name": "José",
  "status": "open",
  "created_at": "2026-11-26T01:38:59.315Z",
  "updated_at": "2026-11-26T01:38:59.315Z"
}
```

---

### 2. Listar tickets (com filtro opcional)

- **Método:** `GET`
- **Rota:** `/tickets`
- **Query Params (opcional):**
  - `status`: filtra tickets pelo status (ex.: `open` ou `closed`)

**Exemplos:**
- Todos os tickets: `GET /tickets`
- Apenas abertos: `GET /tickets?status=open`
- Apenas fechados: `GET /tickets?status=closed`

- **Resposta:** `200 OK` — array JSON com os tickets encontrados.

---

### 3. Atualizar um ticket

- **Método:** `PUT`
- **Rota:** `/tickets/:id`
- **Parâmetros de rota:**
  - `id`: UUID do ticket
- **Body (JSON):**

```json
{
  "equipment": "Notebook",
  "description": "Tela não acende.",
  "status": "open"
}
```

- **Resposta:** `200 OK`

---

### 4. Fechar um ticket (atualizar status)

- **Método:** `PATCH`
- **Rota:** `/tickets/:id/close`
- **Parâmetros de rota:**
  - `id`: UUID do ticket
- **Body (JSON):**

```json
{
  "solution": "Fonte substituída e equipamento testado."
}
```

- **Comportamento:** altera o `status` do ticket para `"closed"`, registra o campo `solution` e atualiza `updated_at`.
- **Resposta:** `200 OK`

---

### 5. Remover um ticket

- **Método:** `DELETE`
- **Rota:** `/tickets/:id`
- **Parâmetros de rota:**
  - `id`: UUID do ticket
- **Resposta:** `200 OK`

## Autor

Samuel Araujo
