# 💸 App Refund

API REST para gerenciamento de solicitações de reembolso de despesas.

O projeto permite que colaboradores cadastrem solicitações de reembolso e enviem comprovantes, enquanto gestores podem consultar as solicitações cadastradas.

## 🚀 Tecnologias

- Node.js
- TypeScript
- Express
- Prisma ORM
- SQLite
- Zod
- JWT (JSON Web Token)
- bcrypt
- Multer

## ✨ Funcionalidades

- Cadastro de usuários e autenticação com JWT.
- Hash de senhas com bcrypt.
- Controle de acesso por perfil de usuário (`employee` e `manage`).
- Criação de solicitações de reembolso.
- Listagem de solicitações com paginação e filtro pelo nome do colaborador.
- Consulta de reembolso por ID.
- Upload de imagens de comprovantes com validação de formato e tamanho de até 3 MB.
- Armazenamento local de arquivos e remoção de arquivos temporários inválidos.
- Validação de dados com Zod e tratamento centralizado de erros.

## 📁 Estrutura do projeto

```text
App-Refund/
├── prisma/           # Schema, banco SQLite e migrations
├── src/
│   ├── configs/      # Configurações de autenticação e upload
│   ├── controllers/  # Lógica das requisições
│   ├── database/     # Cliente Prisma
│   ├── middlewares/  # Autenticação, autorização e erros
│   ├── providers/    # Gerenciamento de arquivos no disco
│   ├── routes/       # Rotas da API
│   ├── types/        # Tipagens personalizadas
│   ├── utils/        # Utilitários
│   ├── app.ts        # Configuração do Express
│   └── server.ts     # Inicialização do servidor
├── tmp/
│   └── uploads/      # Comprovantes armazenados
└── package.json
```

## ⚙️ Como executar

### Pré-requisitos

- Node.js e npm instalados.
- Git (caso queira clonar o repositório).

Com o projeto baixado, abra o terminal na pasta raiz e execute:

```bash
npm install
```

Prepare o banco de dados e gere o Prisma Client:

```bash
npx prisma migrate dev
npx prisma generate
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

A API estará disponível em:

```text
http://localhost:3333
```

Para visualizar os registros do banco de dados com o Prisma Studio:

```bash
npx prisma studio
```

## 📌 Rotas da API

| Método | Rota                 | Descrição                      | Acesso               |
| ------ | -------------------- | ------------------------------ | -------------------- |
| `POST` | `/users`             | Cadastrar usuário              | Público              |
| `POST` | `/sessions`          | Realizar login                 | Público              |
| `POST` | `/uploads`           | Enviar comprovante             | Colaborador          |
| `POST` | `/refunds`           | Criar solicitação de reembolso | Colaborador          |
| `GET`  | `/refunds`           | Listar solicitações            | Gestor               |
| `GET`  | `/refunds/:id`       | Consultar solicitação por ID   | Colaborador e gestor |
| `GET`  | `/uploads/:filename` | Acessar arquivo armazenado     | Público              |

Nas rotas protegidas, envie o token JWT no cabeçalho da requisição:

```http
Authorization: Bearer SEU_TOKEN
```

### Exemplo de cadastro de usuário

`POST /users`

```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha-exemplo",
  "role": "employee"
}
```

### Exemplo de login

`POST /sessions`

```json
{
  "email": "joao@example.com",
  "password": "senha-exemplo"
}
```

### Upload de comprovante

`POST /uploads`

Envie a imagem utilizando `multipart/form-data`, no campo `file`. O nome do arquivo retornado pela API deverá ser utilizado na criação do reembolso.

### Exemplo de solicitação de reembolso

`POST /refunds`

```json
{
  "name": "Almoço durante viagem de trabalho",
  "category": "food",
  "amount": 75.5,
  "filename": "a1b2c3d4e5-comprovante.png"
}
```

Substitua o `filename` pelo nome recebido no upload. A validação atual exige pelo menos 20 caracteres nesse campo.

Categorias disponíveis:

| Categoria       | Descrição   |
| --------------- | ----------- |
| `food`          | Alimentação |
| `transport`     | Transporte  |
| `accommodation` | Hospedagem  |
| `services`      | Serviços    |
| `others`        | Outros      |

### Listagem com paginação e filtro

`GET /refunds?name=João&page=1&perPage=10`

O filtro `name` pesquisa pelo nome do colaborador. A resposta inclui os registros e informações de paginação.

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, foram praticados conceitos de:

- Desenvolvimento de APIs REST com Node.js e TypeScript.
- Organização do backend em controllers, rotas, middlewares e providers.
- Modelagem e relacionamento de dados com Prisma e SQLite.
- Autenticação e autorização baseada em perfis.
- Validação de requisições, upload de arquivos e tratamento de exceções.
- Paginação e filtros em consultas ao banco de dados.

## 🎓 Sobre o projeto

Projeto desenvolvido para fins educacionais durante a formação Full-Stack da [Rocketseat](https://www.rocketseat.com.br/), com foco no aprendizado de desenvolvimento back-end.

## 👨‍💻 Autor

Desenvolvido por **Christian Rufino**.
