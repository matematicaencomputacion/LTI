# syntax=docker/dockerfile:1

# ---- Base ----
FROM node:22-alpine AS base
WORKDIR /app
ENV CI=true

# ---- Dependencies ----
FROM base AS deps
COPY package.json ./
COPY prisma ./prisma
RUN npm install
RUN npx prisma generate

# ---- Development (hot reload via tsx watch) ----
FROM deps AS dev
COPY . .
EXPOSE 4000
CMD ["npm", "run", "dev"]

# ---- Build ----
FROM deps AS build
COPY . .
RUN npm run build

# ---- Production runtime ----
FROM base AS runtime
ENV NODE_ENV=production
COPY package.json ./
COPY prisma ./prisma
RUN npm install --omit=dev && npx prisma generate
COPY --from=build /app/dist ./dist
EXPOSE 4000
CMD ["node", "dist/index.js"]
