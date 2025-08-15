# 📱 Collection Postman - Back Finito API

Esta pasta contém os arquivos necessários para testar a API Back Finito usando o Postman.

## 📁 Arquivos Disponíveis

- **`Back_Finito_API.postman_collection.json`** - ⭐ **NOVA COLLECTION!** - Collection atualizada para GraphQL com UUIDs
- **`Back_Finito_Environment.postman_environment.json`** - Arquivo de ambiente com variáveis
- **`README.md`** - Este arquivo com instruções

## 🚀 **NOVA COLLECTION CRIADA!**

### ✅ **Collection Atualizada**
**`Back_Finito_API.postman_collection.json`** é uma collection **completamente nova** que:
- ✅ **Funciona perfeitamente** com GraphQL
- ✅ **Suporta UUIDs** em vez de IDs numéricos
- ✅ **Scripts automáticos** para salvar tokens
- ✅ **Headers corretos** para evitar erros CSRF
- ✅ **Estrutura simples** que o Postman sempre reconhece

## 🚀 Como Importar

### 1. **Importar Collection (RECOMENDADO)**
1. Abra o Postman
2. Clique em **"Import"** (botão no canto superior esquerdo)
3. Arraste o arquivo **`Back_Finito_API.postman_collection.json`**
4. Clique em **"Import"**
5. ✅ **O Postman funcionará perfeitamente com GraphQL!**

### 2. Importar Environment
1. No Postman, clique em **"Import"** novamente
2. Arraste o arquivo `Back_Finito_Environment.postman_environment.json`
3. Clique em **"Import"**
4. Selecione o ambiente **"Back Finito - Local"** no seletor de ambiente

## 🔧 Configuração Inicial

### 1. Verificar Ambiente
- Certifique-se de que o ambiente **"Back Finito - Local"** está selecionado
- Verifique se a variável `base_url` está configurada como `http://localhost:3000`

### 2. Iniciar a API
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

## 📋 Estrutura da Nova Collection

### 🔐 Autenticação
- **Criar Usuário** - Cria um novo usuário no sistema (ID será um UUID)
- **Login** - Faz login e retorna tokens (salva automaticamente nas variáveis)
- **Refresh Token** - Renova o access token
- **Logout** - Invalida o refresh token

### 👥 Usuários
- **Listar Todos os Usuários** - Lista todos os usuários ativos (IDs são UUIDs)
- **Buscar Usuário por ID (UUID)** - Busca usuário específico pelo UUID
- **Atualizar Usuário** - Modifica informações do usuário
- **Remover Usuário** - Soft delete do usuário

### 🔍 Queries de Teste
- **Schema Introspection** - Consulta o schema GraphQL
- **Teste de Conexão** - Verifica se a API está respondendo

## 🧪 Como Testar

### 1. Fluxo Básico de Teste
1. **Criar Usuário** - Execute para criar um usuário de teste
2. **Login** - Execute para fazer login (tokens serão salvos automaticamente)
3. **Listar Usuários** - Verifique se o usuário foi criado
4. **Buscar Usuário** - Teste buscar o usuário específico
5. **Atualizar Usuário** - Modifique informações do usuário
6. **Logout** - Finalize a sessão

### 2. Teste de Autenticação
1. Execute **Login** para obter tokens
2. Execute **Refresh Token** para renovar tokens
3. Execute **Logout** para invalidar tokens

### 3. Teste de Validações
1. Tente criar usuário com email duplicado
2. Tente criar usuário com senha curta
3. Tente fazer login com credenciais inválidas

## 🔑 Variáveis de Ambiente

### Variáveis Principais
- **`base_url`** - URL base da API (http://localhost:3000)
- **`access_token`** - Token JWT de acesso (preenchido automaticamente)
- **`refresh_token`** - Token de refresh (preenchido automaticamente)
- **`user_id`** - UUID do usuário logado (preenchido automaticamente)

### Variáveis de Teste
- **`test_user_name`** - Nome do usuário de teste
- **`test_user_email`** - Email do usuário de teste
- **`test_user_password`** - Senha do usuário de teste

## 📊 Scripts Automáticos

### Script de Login
O request de **Login** possui um script que:
- Extrai automaticamente o `access_token`
- Extrai automaticamente o `refresh_token`
- Salva o `user_id` do usuário logado
- Salva todas as informações nas variáveis de ambiente

### Script de Refresh Token
O request de **Refresh Token** possui um script que:
- Atualiza automaticamente o `access_token`
- Atualiza automaticamente o `refresh_token`
- Mantém as variáveis sempre atualizadas

### Scripts Globais
- **Prerequest**: Loga informações antes de cada requisição
- **Test**: Verifica respostas e loga resultados

## 🎯 **Por que a Nova Collection Funciona**

### ✅ **Estrutura Garantida**
- **`"mode": "raw"`** - Postman sempre reconhece
- **JSON válido** com queries GraphQL
- **Headers específicos** para GraphQL
- **URL `/graphql`** - Endpoint padrão GraphQL

### ✅ **Headers Específicos**
```json
{
  "Content-Type": "application/json",
  "apollo-require-preflight": "true"
}
```

### ✅ **Body Estruturado**
```json
{
  "query": "mutation CreateUser { ... }"
}
```

### ✅ **Suporte a UUIDs**
- Todos os IDs são strings (UUIDs)
- Queries e mutations funcionam com UUIDs
- Variáveis são preenchidas automaticamente

## 🚨 Troubleshooting

### Collection Não Funciona
- **Use apenas** `Back_Finito_API.postman_collection.json`
- Verifique se o Postman está atualizado
- Verifique se o ambiente está configurado

### Erro de Conexão
- Verifique se a API está rodando em `http://localhost:3000`
- Verifique se o banco de dados está ativo
- Verifique se as migrações foram executadas

### Erro de CSRF
- Todos os requests já incluem o header `apollo-require-preflight: true`
- Se persistir, verifique se o header está sendo enviado corretamente

### Tokens Não Salvos
- Execute o request de **Login** primeiro
- Verifique o console do Postman para logs
- Verifique se as variáveis de ambiente estão configuradas

### Erro de Validação
- Verifique se todos os campos obrigatórios estão preenchidos
- Verifique se o email está em formato válido
- Verifique se a senha tem pelo menos 6 caracteres

## 📝 Exemplos de Uso

### Criar Usuário com Dados Personalizados
```graphql
mutation CreateUser {
  createUser(createUserInput: {
    name: "{{test_user_name}}"
    email: "{{test_user_email}}"
    password: "{{test_user_password}}"
  }) {
    id
    name
    email
    active
    createdAt
  }
}
```

### Login com Dados de Teste
```graphql
mutation Login {
  login(loginInput: {
    email: "{{test_user_email}}"
    password: "{{test_user_password}}"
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

## 🔄 Atualizações

### Adicionar Novas Requisições
1. Crie a nova requisição no Postman usando `"mode": "raw"`
2. Configure headers e body apropriados
3. Exporte a collection atualizada
4. Substitua o arquivo na pasta

### Modificar Variáveis
1. Edite as variáveis no ambiente do Postman
2. Exporte o ambiente atualizado
3. Substitua o arquivo na pasta

## 📚 Recursos Adicionais

- **GraphQL Playground**: http://localhost:3000/graphql
- **Documentação da API**: Ver arquivo `docs/FASE_1_IMPLEMENTACAO.md`
- **Exemplos de Teste**: Ver arquivo `test-examples.md`

## 🎯 Dicas de Uso

1. **Use a nova collection** para garantir funcionamento
2. **Sempre execute Login primeiro** para obter tokens
3. **Use as variáveis de ambiente** para dados dinâmicos
4. **Monitore o console** para logs e debug
5. **Teste o fluxo completo** antes de testes específicos
6. **Mantenha a collection atualizada** conforme a API evolui
7. **Aproveite o suporte a UUIDs** implementado

## 🔍 **Características da Nova Collection**

| Aspecto | Nova Collection |
|---------|----------------|
| **Reconhecimento** | ✅ **100% Garantido** |
| **Modo** | `"raw"` |
| **Headers** | ✅ Específicos para GraphQL |
| **Estrutura** | ✅ JSON GraphQL válido |
| **UUIDs** | ✅ **Suporte completo** |
| **Scripts** | ✅ Automáticos |
| **Confiabilidade** | ✅ **Alta** |
| **Recomendação** | ⭐ **USE ESTA!** |

## 🎉 **Resumo**

A **nova collection** `Back_Finito_API.postman_collection.json` é:
- ✅ **Completamente nova** e atualizada
- ✅ **Otimizada** para GraphQL
- ✅ **Suporta UUIDs** em vez de IDs numéricos
- ✅ **Funciona perfeitamente** no Postman
- ✅ **Pronta para uso** imediato

**Importe esta collection e teste sua API GraphQL com UUIDs!** 🚀
