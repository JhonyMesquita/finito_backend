# 🚨 Mensagens de Erro Amigáveis - Back Finito API

## 📋 Visão Geral

Este documento descreve as melhorias implementadas para tornar as mensagens de erro da API mais amigáveis e compreensíveis para os usuários finais.

## 🎯 Objetivos

- ✅ **Traduzir mensagens** para português brasileiro
- ✅ **Fornecer contexto** sobre o que deu errado
- ✅ **Sugerir soluções** para resolver o problema
- ✅ **Padronizar formato** de resposta de erro
- ✅ **Melhorar experiência** do usuário

## 🏗️ Arquitetura Implementada

### 1. Decoradores Personalizados (`src/common/decorators/validation.decorators.ts`)

Decoradores customizados que fornecem mensagens de erro em português:

```typescript
// Antes (class-validator padrão)
@IsEmail()
@MinLength(6)
@IsNotEmpty()

// Depois (decoradores personalizados)
@IsEmailFormatPT()
@IsPasswordPT()
@IsRequiredFieldPT('nome')
```

#### Decoradores Disponíveis

- **`IsStringPT()`** - Valida se é string
- **`IsEmailFormatPT()`** - Valida formato de email
- **`IsPasswordPT()`** - Valida senha (mínimo 6 caracteres)
- **`IsRequiredFieldPT(fieldName)`** - Campo obrigatório com nome personalizado
- **`IsUUIDPT()`** - Valida formato UUID
- **`IsDateStringPT()`** - Valida formato de data
- **`IsDecimalPT()`** - Valida valores decimais
- **`MinPT()` / `MaxPT()`** - Valida valores mínimos/máximos

### 2. Interceptor de Validação (`src/common/interceptors/validation.interceptor.ts`)

Intercepta erros de validação e os formata de forma mais clara:

```typescript
// Formata erros de validação para:
{
  "message": "Erro de validação",
  "errors": [
    {
      "field": "email",
      "message": "Digite um email válido (exemplo: usuario@email.com)",
      "value": "email-invalido"
    }
  ],
  "statusCode": 400
}
```

### 3. Filtro Global de Exceções (`src/common/filters/global-exception.filter.ts`)

Filtro global que trata todos os tipos de erro e os formata consistentemente:

```typescript
// Resposta de erro padronizada:
{
  "success": false,
  "message": "Mensagem traduzida em português",
  "errorCode": "CODIGO_ERRO",
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/graphql",
  "method": "POST",
  "errors": [...],
  "details": {
    "field": "campo_específico",
    "value": "valor_problemático",
    "suggestion": "Sugestão para resolver o problema"
  }
}
```

### 4. Configuração de Validação (`src/main.ts`)

Configuração global do ValidationPipe com tradução automática:

```typescript
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
  exceptionFactory: (errors) => {
    // Traduz mensagens automaticamente
    const formattedErrors = errors.map(error => {
      // Lógica de tradução
    });
    
    return new BadRequestException({
      message: 'Erro de validação',
      errors: formattedErrors,
      statusCode: 400,
    });
  },
}));
```

## 📝 Exemplos de Mensagens

### Antes vs. Depois

#### ❌ **Antes (Inglês, Técnico)**
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "must be an email"
    },
    {
      "field": "password",
      "message": "must be longer than or equal to 6 characters"
    }
  ]
}
```

#### ✅ **Depois (Português, Amigável)**
```json
{
  "message": "Erro de validação",
  "errors": [
    {
      "field": "email",
      "message": "Digite um email válido (exemplo: usuario@email.com)",
      "value": "email-invalido"
    },
    {
      "field": "password",
      "message": "A senha deve ter pelo menos 6 caracteres",
      "value": "123"
    }
  ],
  "statusCode": 400
}
```

### Exemplos de Mensagens Específicas

#### 🔐 **Autenticação**
```json
{
  "message": "Email ou senha incorretos",
  "errorCode": "INVALID_CREDENTIALS",
  "details": {
    "field": "credentials",
    "suggestion": "Verifique seu email e senha e tente novamente"
  }
}
```

#### 👤 **Usuários**
```json
{
  "message": "Já existe um usuário com este email",
  "errorCode": "EMAIL_ALREADY_EXISTS",
  "details": {
    "field": "email",
    "value": "joao@email.com",
    "suggestion": "Use um email diferente ou faça login com este email"
  }
}
```

#### 🔑 **Tokens**
```json
{
  "message": "Token de refresh expirado",
  "errorCode": "REFRESH_TOKEN_EXPIRED",
  "details": {
    "field": "refreshToken",
    "suggestion": "Faça login novamente para obter um novo token"
  }
}
```

## 🎨 Códigos de Erro

### Códigos Implementados

- **`EMAIL_ALREADY_EXISTS`** - Email já cadastrado
- **`USER_NOT_FOUND`** - Usuário não encontrado
- **`INVALID_CREDENTIALS`** - Credenciais inválidas
- **`INVALID_PASSWORD`** - Senha incorreta
- **`ACCOUNT_DISABLED`** - Conta desativada
- **`INVALID_REFRESH_TOKEN`** - Token de refresh inválido
- **`REFRESH_TOKEN_EXPIRED`** - Token de refresh expirado
- **`TOKEN_EXPIRED`** - Token de acesso expirado
- **`INVALID_TOKEN`** - Token inválido
- **`BAD_REQUEST`** - Requisição inválida
- **`UNAUTHORIZED`** - Não autorizado
- **`FORBIDDEN`** - Acesso negado
- **`NOT_FOUND`** - Não encontrado
- **`CONFLICT`** - Conflito de dados
- **`INTERNAL_SERVER_ERROR`** - Erro interno do servidor

## 🔧 Como Usar

### 1. **Decoradores nos DTOs**

```typescript
import { IsRequiredFieldPT, IsEmailFormatPT, IsPasswordPT } from '../../common/decorators/validation.decorators';

@InputType()
export class CreateUserInput {
  @Field({ description: 'Nome completo do usuário' })
  @IsRequiredFieldPT('nome')
  name: string;

  @Field({ description: 'Email único do usuário' })
  @IsRequiredFieldPT('email')
  @IsEmailFormatPT()
  email: string;

  @Field({ description: 'Senha com pelo menos 6 caracteres' })
  @IsRequiredFieldPT('senha')
  @IsPasswordPT()
  password: string;
}
```

### 2. **Exceções Personalizadas**

```typescript
throw new ConflictException({
  message: 'Já existe um usuário com este email',
  errorCode: 'EMAIL_ALREADY_EXISTS',
  statusCode: 409,
  details: {
    field: 'email',
    value: email,
    suggestion: 'Use um email diferente ou faça login com este email',
  },
});
```

### 3. **Tratamento de Erros**

```typescript
try {
  // Operação que pode falhar
} catch (error) {
  if (error.message?.includes('Usuário não encontrado')) {
    throw new UnauthorizedException({
      message: 'Email ou senha incorretos',
      errorCode: 'INVALID_CREDENTIALS',
      details: {
        field: 'credentials',
        suggestion: 'Verifique seu email e senha e tente novamente',
      },
    });
  }
  throw error;
}
```

## 📊 Benefícios

### ✅ **Para Usuários Finais**
- Mensagens claras em português
- Contexto sobre o que deu errado
- Sugestões para resolver problemas
- Formato consistente de erro

### ✅ **Para Desenvolvedores**
- Códigos de erro padronizados
- Estrutura de erro consistente
- Fácil debugging e troubleshooting
- Logs estruturados

### ✅ **Para Frontend**
- Formatação consistente de erros
- Códigos de erro para lógica condicional
- Mensagens prontas para exibição
- Detalhes para validação de formulários

## 🚀 Próximos Passos

### Melhorias Planejadas

1. **Mais Traduções**
   - Mensagens de erro do Prisma
   - Erros de banco de dados
   - Erros de sistema

2. **Internacionalização**
   - Suporte a múltiplos idiomas
   - Configuração de idioma por usuário
   - Fallback para inglês

3. **Logs Estruturados**
   - Logs de erro detalhados
   - Rastreamento de erros
   - Métricas de erro

4. **Documentação de API**
   - Exemplos de erro para cada endpoint
   - Códigos de erro documentados
   - Guia de troubleshooting

## 📚 Referências

- [NestJS Exception Filters](https://docs.nestjs.com/exception-filters)
- [NestJS Interceptors](https://docs.nestjs.com/interceptors)
- [class-validator Decorators](https://github.com/typestack/class-validator)
- [GraphQL Error Handling](https://graphql.org/learn/validation/)

## 🎉 Conclusão

As mensagens de erro amigáveis foram implementadas com sucesso, proporcionando:

- ✅ **Experiência melhorada** para usuários finais
- ✅ **Desenvolvimento mais eficiente** para desenvolvedores
- ✅ **Integração mais fácil** para frontend
- ✅ **Manutenção simplificada** da API

A API agora fornece feedback claro e útil para todos os tipos de erro, melhorando significativamente a experiência do usuário e facilitando o desenvolvimento de aplicações cliente.
