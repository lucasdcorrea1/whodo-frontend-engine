# Dockerfile para aplicação Next.js
# Usando multi-stage build para otimizar o tamanho da imagem

# Estágio 1: Dependências
FROM node:18.17.1-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copiar arquivos de dependências
COPY package.json package-lock.json ./
RUN npm ci --only=production --frozen-lockfile

# Estágio 2: Build
FROM node:18.17.1-alpine AS builder
WORKDIR /app

# Copiar dependências do estágio anterior
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Instalar todas as dependências (incluindo devDependencies para o build)
RUN npm ci --frozen-lockfile

# Fazer o build da aplicação
RUN npm run build

# Estágio 3: Produção
FROM node:18.17.1-alpine AS runner
WORKDIR /app

# Criar usuário não-root para segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos necessários para produção
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Ajustar permissões
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expor porta
EXPOSE 3000

# Definir variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
