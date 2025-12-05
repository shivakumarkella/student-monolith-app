# Stage 1: build
FROM node:18-alpine AS builder
WORKDIR /app

# install deps
COPY package*.json ./
RUN npm ci --production=false

# copy source + build
COPY . .
RUN npm run build

# Stage 2: runtime
FROM node:18-alpine AS runtime
WORKDIR /app

# production deps only
COPY package*.json ./
RUN npm ci --production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src

ENV NODE_ENV=production
EXPOSE 8080

# Run the compiled JS
CMD ["node", "dist/app.js"]
