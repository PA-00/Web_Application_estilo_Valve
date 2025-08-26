# ========================
# Etapa 1: build (Node)
# ========================
FROM node:22.18.0 AS build

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar package.json (cuando exista) e instalar dependencias
COPY package.json pnpm-lock.yaml ./


# Instalar dependencias (se ejecutará después de crear el proyecto)
RUN npm install -g pnpm
RUN pnpm install

# Copiar el resto del código
COPY . .

RUN pnpm build


# ========================
# Etapa 2: producción (Nginx)
# ========================

# Imagen base con Nginx
FROM nginx:alpine 

# Copiar archivos de build desde la etapa anterior
COPY --from=build /app/dist /usr/share/nginx/html

# Exponer el puerto por defecto de React
EXPOSE 80

# Comando por defecto (servidor de desarrollo)
CMD ["nginx", "-g", "daemon off;"]
