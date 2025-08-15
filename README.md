# 🚀 Back Finito - API Backend

API backend desenvolvida em NestJS com GraphQL, Prisma e PostgreSQL para gerenciamento de usuários e autenticação.

## 🏗️ Arquitetura

- **Framework**: NestJS
- **API**: GraphQL com Apollo Server
- **ORM**: Prisma
- **Banco de Dados**: PostgreSQL
- **Autenticação**: JWT com refresh tokens
- **Validação**: class-validator

## 📋 Pré-requisitos

- Node.js 18+ 
- Docker e Docker Compose
- npm ou yarn

## 🚀 Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd back_finito
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. **Inicie o banco de dados**
```bash
npm run db:up
```

5. **Execute as migrações do Prisma**
```bash
npm run prisma:migrate
```

6. **Gere o cliente Prisma**
```bash
npm run prisma:generate
```

7. **Inicie a aplicação**
```bash
npm run start:dev
```

## 🌐 Endpoints

- **API GraphQL**: http://localhost:3000/graphql
- **Playground GraphQL**: http://localhost:3000/graphql

## 📊 Estrutura do Banco de Dados

### Tabelas Principais

- **users**: Usuários do sistema
- **tokens**: Tokens de refresh para autenticação
- **markets**: Mercados/estabelecimentos
- **purchases**: Compras dos usuários
- **categories**: Categorias de produtos
- **purchase_items**: Itens das compras

## 🔐 Autenticação

### Login
```graphql
mutation Login($loginInput: LoginInput!) {
  login(loginInput: $loginInput) {
    accessToken
    refreshToken
    user {
      id
      name
      email
      active
    }
  }
}
```

### Refresh Token
```graphql
mutation RefreshToken($refreshTokenInput: RefreshTokenInput!) {
  refreshToken(refreshTokenInput: $refreshTokenInput) {
    accessToken
    refreshToken
    user {
      id
      name
      email
      active
    }
  }
}
```

### Logout
```graphql
mutation Logout($refreshToken: String!) {
  logout(refreshToken: $refreshToken)
}
```

## 👥 Usuários

### Criar Usuário
```graphql
mutation CreateUser($createUserInput: CreateUserInput!) {
  createUser(createUserInput: $createUserInput) {
    id
    name
    email
    active
    createdAt
  }
}
```

### Listar Usuários
```graphql
query GetUsers {
  users {
    id
    name
    email
    active
    lastLogin
    createdAt
  }
}
```

### Buscar Usuário por ID
```graphql
query GetUser($id: Int!) {
  user(id: $id) {
    id
    name
    email
    active
    lastLogin
    createdAt
    updatedAt
  }
}
```

## 🛠️ Scripts Disponíveis

- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run build` - Compila a aplicação
- `npm run db:up` - Inicia o banco PostgreSQL
- `npm run db:down` - Para o banco PostgreSQL
- `npm run db:reset` - Reseta o banco (remove dados)
- `npm run prisma:generate` - Gera cliente Prisma
- `npm run prisma:migrate` - Executa migrações
- `npm run prisma:studio` - Abre Prisma Studio
- `npm run lint` - Executa linting
- `npm run test` - Executa testes

## 🔧 Configuração do Ambiente

### Variáveis de Ambiente (.env)

```env
# Banco de Dados
DATABASE_URL="postgresql://postgres:password@localhost:5432/finito_db?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Aplicação
PORT=3000
NODE_ENV=development
```

## 📁 Estrutura do Projeto

```
src/
├── auth/                 # Módulo de autenticação
│   ├── dto/             # Data Transfer Objects
│   ├── entities/        # Entidades GraphQL
│   ├── auth.service.ts  # Serviço de autenticação
│   ├── auth.resolver.ts # Resolver GraphQL
│   └── auth.module.ts   # Módulo de autenticação
├── users/               # Módulo de usuários
│   ├── dto/             # Data Transfer Objects
│   ├── entities/        # Entidades GraphQL
│   ├── users.service.ts # Serviço de usuários
│   ├── users.resolver.ts # Resolver GraphQL
│   └── users.module.ts  # Módulo de usuários
├── common/              # Módulos comuns
│   └── prisma/          # Serviço Prisma
├── app.module.ts        # Módulo principal
└── main.ts              # Arquivo de entrada
```

## 🧪 Testes

```bash
# Executar todos os testes
npm run test

# Executar testes em modo watch
npm run test:watch

# Executar testes com cobertura
npm run test:cov

# Executar testes e2e
npm run test:e2e
```

## 🐳 Docker

### Iniciar apenas o banco
```bash
npm run db:up
```

### Parar o banco
```bash
npm run db:down
```

### Resetar o banco (remove dados)
```bash
npm run db:reset
```

## 📝 Logs

A aplicação utiliza diferentes níveis de log:
- **Query**: Logs das consultas SQL do Prisma
- **Info**: Informações gerais da aplicação
- **Warn**: Avisos
- **Error**: Erros

## 🔒 Segurança

- Senhas são hasheadas com bcrypt
- JWT com tempo de expiração configurável
- Refresh tokens para renovação automática
- Validação de entrada com class-validator
- Soft delete para usuários

## 🚀 Deploy

### Produção
```bash
npm run build
npm run start:prod
```

### Variáveis de Ambiente para Produção
- Altere `JWT_SECRET` para uma chave segura
- Configure `DATABASE_URL` para seu banco de produção
- Defina `NODE_ENV=production`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença UNLICENSED.

## 🆘 Suporte

Para suporte, abra uma issue no repositório ou entre em contato com a equipe de desenvolvimento.
