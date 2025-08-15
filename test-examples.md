# 🧪 Exemplos de Teste da API

## 🚀 Como Testar

### 1. Iniciar o Projeto
```bash
# Iniciar banco de dados
npm run db:up

# Gerar cliente Prisma
npm run prisma:generate

# Executar migrações
npm run prisma:migrate

# Iniciar aplicação
npm run start:dev
```

### 2. Acessar o Playground GraphQL
Abra no navegador: http://localhost:3000/graphql

## 📝 Exemplos de Queries e Mutations

### 🔐 Autenticação

#### Criar Usuário
```graphql
mutation CreateUser {
  createUser(createUserInput: {
    name: "João Silva"
    email: "joao@email.com"
    password: "123456"
  }) {
    id
    name
    email
    active
    createdAt
  }
}
```

#### Login
```graphql
mutation Login {
  login(loginInput: {
    email: "joao@email.com"
    password: "123456"
  }) {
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

#### Refresh Token
```graphql
mutation RefreshToken {
  refreshToken(refreshTokenInput: {
    refreshToken: "seu-refresh-token-aqui"
  }) {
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

#### Logout
```graphql
mutation Logout {
  logout(refreshToken: "seu-refresh-token-aqui")
}
```

### 👥 Usuários

#### Listar Todos os Usuários
```graphql
query GetUsers {
  users {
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

#### Buscar Usuário por ID
```graphql
query GetUser {
  user(id: 1) {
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

#### Atualizar Usuário
```graphql
mutation UpdateUser {
  updateUser(updateUserInput: {
    id: 1
    name: "João Silva Atualizado"
    email: "joao.novo@email.com"
  }) {
    id
    name
    email
    active
    updatedAt
  }
}
```

#### Remover Usuário (Soft Delete)
```graphql
mutation RemoveUser {
  removeUser(id: 1) {
    id
    name
    email
    active
    deletedAt
  }
}
```

## 🔍 Testando Cenários

### 1. Fluxo Completo de Usuário
1. Criar usuário
2. Fazer login
3. Verificar dados do usuário
4. Atualizar informações
5. Fazer logout

### 2. Validações
- Tentar criar usuário com email duplicado
- Tentar criar usuário com senha curta
- Tentar fazer login com credenciais inválidas
- Tentar acessar usuário inexistente

### 3. Segurança
- Verificar se senhas não são retornadas
- Verificar se soft delete funciona
- Verificar se tokens expiram corretamente

## 📊 Exemplos de Respostas

### Resposta de Sucesso - Criar Usuário
```json
{
  "data": {
    "createUser": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "active": true,
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### Resposta de Sucesso - Login
```json
{
  "data": {
    "login": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "uuid-gerado-aqui",
      "user": {
        "id": 1,
        "name": "João Silva",
        "email": "joao@email.com",
        "active": true
      }
    }
  }
}
```

### Resposta de Erro - Email Duplicado
```json
{
  "errors": [
    {
      "message": "User with this email already exists",
      "extensions": {
        "code": "CONFLICT"
      }
    }
  ]
}
```

## 🧹 Limpeza dos Testes

### Resetar Banco de Dados
```bash
npm run db:reset
```

### Parar Aplicação
```bash
# Ctrl+C para parar a aplicação
# Ou em outro terminal:
npm run db:down
```

## 📱 Testando com Insomnia/Postman

### Headers para Autenticação
```json
{
  "Authorization": "Bearer seu-access-token-aqui"
}
```

### URL Base
```
http://localhost:3000/graphql
```

### Método
```
POST
```

### Body (GraphQL)
```graphql
query {
  users {
    id
    name
    email
  }
}
```

## 🎯 Dicas de Teste

1. **Sempre teste o fluxo completo** antes de testar casos específicos
2. **Use o Playground GraphQL** para explorar o schema
3. **Teste validações** com dados inválidos
4. **Verifique logs** no terminal para debug
5. **Use variáveis** no Playground para facilitar testes repetitivos

## 🚨 Problemas Comuns

### Erro de Conexão com Banco
- Verificar se Docker está rodando
- Verificar se container PostgreSQL está ativo
- Verificar variáveis de ambiente

### Erro de Compilação
- Verificar se todas as dependências estão instaladas
- Verificar sintaxe TypeScript
- Executar `npm run build` para identificar erros

### Erro de Validação
- Verificar se campos obrigatórios estão preenchidos
- Verificar formato de email
- Verificar tamanho mínimo de senha
