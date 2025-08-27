# ----- Build stage -----
FROM node:20-alpine AS build

WORKDIR /app

# Copy package.json và package-lock.json trước để cache
COPY package*.json ./

# Cài dependency
RUN npm install

# Copy toàn bộ source code
COPY . .

# Rebuild esbuild trong môi trường Docker (fix lỗi version mismatch)
RUN npm rebuild esbuild

# Build project
RUN npm run build

# ----- Serve stage -----
FROM nginx:alpine

# Copy file build sang nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copy file config Nginx nếu cần (tùy bạn)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
