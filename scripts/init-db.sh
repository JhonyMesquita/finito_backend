#!/bin/bash

# Script para inicializar o banco de dados PostgreSQL
echo "🚀 Inicializando banco de dados PostgreSQL..."

# Verificar se o Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Por favor, inicie o Docker primeiro."
    exit 1
fi

# Parar e remover container existente se houver
echo "🔄 Parando container existente..."
docker stop finito-postgres 2>/dev/null || true
docker rm finito-postgres 2>/dev/null || true

# Criar e iniciar container PostgreSQL
echo "🐘 Criando container PostgreSQL..."
docker run -d \
    --name finito-postgres \
    -e POSTGRES_DB=finito_db \
    -e POSTGRES_USER=postgres \
    -e POSTGRES_PASSWORD=password \
    -p 5432:5432 \
    postgres:15

# Aguardar o banco estar pronto
echo "⏳ Aguardando banco estar pronto..."
sleep 10

# Verificar se o banco está rodando
if docker exec finito-postgres pg_isready -U postgres -d finito_db > /dev/null 2>&1; then
    echo "✅ Banco de dados PostgreSQL está rodando!"
    echo "📊 Host: localhost"
    echo "🔌 Porta: 5432"
    echo "🗄️  Database: finito_db"
    echo "👤 Usuário: postgres"
    echo "🔑 Senha: password"
    echo ""
    echo "🔗 URL de conexão: postgresql://postgres:password@localhost:5432/finito_db"
else
    echo "❌ Erro ao conectar com o banco de dados"
    exit 1
fi
