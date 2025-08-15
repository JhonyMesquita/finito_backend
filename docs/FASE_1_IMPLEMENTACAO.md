# 📋 Fase 1 - Implementação Base

## 🎯 Objetivos da Fase 1

Esta fase focou na implementação da estrutura base da API, incluindo:
- Configuração do projeto NestJS
- Estruturação do banco de dados com Prisma
- CRUD básico de usuários
- Sistema de autenticação e login
- Configuração do GraphQL

## 🏗️ Estrutura Implementada

### 1. Configuração do Projeto

#### Dependências Instaladas
```bash
# NestJS e GraphQL
@nestjs/graphql @nestjs/apollo graphql apollo-server-express

# Autenticação
@nestjs/passport passport passport-local passport-jwt @nestjs/jwt

# Validação e Utilitários
bcryptjs class-validator class-transformer @nestjs/config

# Banco de Dados
prisma @prisma/client

# Utilitários
uuid
```

#### Scripts Adicionados ao package.json
```json
{
  "db:up": "docker-compose up -d",
  "db:down": "docker-compose down",
  "db:reset": "docker-compose down -v && docker-compose up -d",
  "prisma:generate": "prisma generate",
  "prisma:migrate": "prisma migrate dev",
  "prisma:studio": "prisma studio",
  "prisma:seed": "ts-node prisma/seed.ts"
}
```

### 2. Banco de Dados

#### Schema Prisma Implementado
```prisma
model User {
  id           Int      @id @default(autoincrement())
  name         String
  email        String   @unique
  passwordHash String   @map("password_hash")
  active       Boolean  @default(true)
  lastLogin    DateTime? @map("last_login")
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")
  deletedAt    DateTime? @map("deleted_at")

  tokens      Token[]
  purchases   Purchase[]

  @@map("users")
}

model Token {
  id           Int      @id @default(autoincrement())
  userId       Int      @map("user_id")
  refreshToken String   @map("refresh_token")
  deviceInfo   String?  @map("device_info")
  expiresAt    DateTime @map("expires_at")
  createdAt    DateTime @default(now()) @map("created_at")

  user        User     @relation(fields: [userId], references: [id])

  @@map("tokens")
}

model Market {
  id        Int        @id @default(autoincrement())
  name      String
  address   String
  createdAt DateTime   @default(now()) @map("created_at")

  purchases Purchase[]

  @@map("markets")
}

model Purchase {
  id            Int            @id @default(autoincrement())
  userId        Int            @map("user_id")
  marketId      Int            @map("market_id")
  purchaseDate  DateTime       @map("purchase_date")
  totalAmount   Decimal        @map("total_amount") @db.Decimal(10, 2)
  createdAt     DateTime       @default(now()) @map("created_at")

  user         User           @relation(fields: [userId], references: [id])
  market       Market         @relation(fields: [marketId], references: [id])
  items        PurchaseItem[]

  @@map("purchases")
}

model Category {
  id          Int            @id @default(autoincrement())
  name        String
  description String?

  items      PurchaseItem[]

  @@map("categories")
}

model PurchaseItem {
  id           Int      @id @default(autoincrement())
  purchaseId   Int      @map("purchase_id")
  categoryId   Int      @map("category_id")
  productName  String   @map("product_name")
  productBrand String?  @map("product_brand")
  quantity    Decimal  @db.Decimal(10, 3)
  unit        String
  unitPrice   Decimal  @map("unit_price") @db.Decimal(10, 2)
  totalPrice  Decimal  @map("total_price") @db.Decimal(10, 2)

  purchase    Purchase @relation(fields: [purchaseId], references: [id])
  category   Category @relation(fields: [categoryId], references: [id])

  @@map("purchase_items")
}
```

#### Características do Schema
- **Mapeamento de campos**: Uso de `@map()` para manter nomes de colunas em snake_case
- **Relacionamentos**: Implementação de todas as relações entre tabelas
- **Tipos de dados**: Uso apropriado de tipos Prisma (Decimal para valores monetários)
- **Timestamps**: Campos de criação, atualização e soft delete
- **Soft Delete**: Implementado para usuários com campo `deletedAt`

### 3. Módulo de Usuários

#### Estrutura de Arquivos
```
src/users/
├── dto/
│   ├── create-user.input.ts
│   └── update-user.input.ts
├── entities/
│   └── user.entity.ts
├── users.service.ts
├── users.resolver.ts
└── users.module.ts
```

#### Funcionalidades Implementadas
- ✅ **Criar usuário**: Validação de email único, hash de senha
- ✅ **Listar usuários**: Filtro de usuários ativos (soft delete)
- ✅ **Buscar usuário por ID**: Validação de existência
- ✅ **Atualizar usuário**: Atualização parcial com validações
- ✅ **Remover usuário**: Soft delete (não remove fisicamente)
- ✅ **Atualizar último login**: Para controle de sessões

#### Validações Implementadas
- Email único no sistema
- Senha com mínimo de 6 caracteres
- Nome obrigatório
- Email em formato válido

### 4. Módulo de Autenticação

#### Estrutura de Arquivos
```
src/auth/
├── dto/
│   ├── login.input.ts
│   └── refresh-token.input.ts
├── entities/
│   └── auth.entity.ts
├── auth.service.ts
├── auth.resolver.ts
└── auth.module.ts
```

#### Funcionalidades Implementadas
- ✅ **Login**: Validação de credenciais, geração de tokens
- ✅ **Refresh Token**: Renovação automática de tokens
- ✅ **Logout**: Invalidação de refresh tokens
- ✅ **Validação de Token**: Verificação de JWT

#### Sistema de Tokens
- **Access Token**: JWT com expiração de 15 minutos
- **Refresh Token**: UUID único com expiração de 7 dias
- **Armazenamento**: Tokens salvos no banco com informações do dispositivo
- **Segurança**: Senhas hasheadas com bcrypt (salt rounds: 10)

### 5. Configuração GraphQL

#### Configuração Principal
```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  autoSchemaFile: true,
  playground: true,
  introspection: true,
})
```

#### Resolvers Implementados
- **UsersResolver**: CRUD completo de usuários
- **AuthResolver**: Operações de autenticação

#### Queries e Mutations Disponíveis
```graphql
# Usuários
createUser(createUserInput: CreateUserInput!): User
users: [User!]!
user(id: Int!): User
updateUser(updateUserInput: UpdateUserInput!): User
removeUser(id: Int!): User

# Autenticação
login(loginInput: LoginInput!): AuthResponse
refreshToken(refreshTokenInput: RefreshTokenInput!): AuthResponse
logout(refreshToken: String!): Boolean
```

### 6. Configuração de Ambiente

#### Variáveis de Ambiente (.env)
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

#### Docker Compose
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    container_name: finito-postgres
    environment:
      POSTGRES_DB: finito_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped
```

### 7. Estrutura de Pastas

#### Organização Implementada
```
src/
├── auth/                 # Autenticação
├── users/               # Gerenciamento de usuários
├── common/              # Serviços comuns
│   └── prisma/          # Cliente Prisma
├── app.module.ts        # Módulo principal
└── main.ts              # Configuração da aplicação
```

#### Módulos Principais
- **PrismaModule**: Global, fornece conexão com banco
- **UsersModule**: Gerenciamento de usuários
- **AuthModule**: Autenticação e autorização
- **AppModule**: Módulo raiz da aplicação

## 🔧 Configurações Técnicas

### Validação Global
```typescript
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
}));
```

### Logs do Prisma
```typescript
super({
  log: ['query', 'info', 'warn', 'error'],
});
```

### Configuração JWT
```typescript
JwtModule.register({
  secret: process.env.JWT_SECRET || 'fallback-secret',
  signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '15m' },
})
```

## 🚀 Como Executar

### 1. Preparar Ambiente
```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações
```

### 2. Iniciar Banco
```bash
# Usando Docker Compose
npm run db:up

# Ou usando script
./scripts/init-db.sh
```

### 3. Configurar Banco
```bash
# Gerar cliente Prisma
npm run prisma:generate

# Executar migrações
npm run prisma:migrate
```

### 4. Iniciar Aplicação
```bash
# Modo desenvolvimento
npm run start:dev

# Modo produção
npm run build
npm run start:prod
```

## 🌐 Endpoints Disponíveis

- **GraphQL**: http://localhost:3000/graphql
- **Playground**: http://localhost:3000/graphql (interface interativa)

## 🧪 Testes da Implementação

### Testes de Usuário
1. **Criar usuário**: ✅ Funcionando
2. **Login**: ✅ Funcionando
3. **Refresh token**: ✅ Funcionando
4. **Logout**: ✅ Funcionando
5. **CRUD usuários**: ✅ Funcionando

### Testes de Segurança
1. **Hash de senha**: ✅ Implementado
2. **Validação de entrada**: ✅ Implementado
3. **JWT**: ✅ Implementado
4. **Refresh tokens**: ✅ Implementado

## 📊 Métricas da Fase 1

- **Arquivos criados**: 25+
- **Linhas de código**: ~800+
- **Módulos implementados**: 3 (Users, Auth, Prisma)
- **Resolvers GraphQL**: 2
- **Entidades**: 6 tabelas
- **Funcionalidades**: 15+ operações

## 🔄 Próximos Passos (Fase 2)

### Funcionalidades Planejadas
- [ ] Implementação de mercados (markets)
- [ ] Sistema de compras (purchases)
- [ ] Categorias de produtos
- [ ] Itens de compra
- [ ] Relatórios e estatísticas

### Melhorias Técnicas
- [ ] Middleware de autenticação
- [ ] Rate limiting
- [ ] Logs estruturados
- [ ] Testes automatizados
- [ ] Documentação da API

## 📝 Notas de Implementação

### Decisões Técnicas
1. **Soft Delete**: Escolhido para manter histórico de usuários
2. **Refresh Tokens**: Implementados para melhor UX
3. **Validação**: class-validator para validação de entrada
4. **Mapeamento**: snake_case no banco, camelCase no código

### Considerações de Segurança
1. **Senhas**: Hash com bcrypt (10 rounds)
2. **JWT**: Tempo de expiração configurável
3. **Tokens**: Armazenamento seguro no banco
4. **Validação**: Whitelist de campos permitidos

### Performance
1. **Prisma**: Conexão otimizada com pool
2. **GraphQL**: Schema automático para desenvolvimento
3. **Validação**: Transform automático de tipos

## 🎉 Conclusão da Fase 1

A primeira fase foi implementada com sucesso, fornecendo:
- ✅ Estrutura base sólida da aplicação
- ✅ Sistema de usuários completo
- ✅ Autenticação robusta
- ✅ Banco de dados estruturado
- ✅ API GraphQL funcional
- ✅ Documentação completa

A aplicação está pronta para a próxima fase de desenvolvimento, com uma base sólida e bem estruturada.
