# syntax=docker/dockerfile:1

# ---- Base ----
FROM node:22-alpine AS base
WORKDIR /app
ENV CI=true

# ---- Dependencies ----
FROM base AS deps
COPY package.json ./
RUN npm install

# ---- Development (Vite HMR) ----
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---- Build ----
FROM deps AS build
COPY . .
RUN npm run build

# ---- Production runtime (static files via nginx) ----
FROM nginx:alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
