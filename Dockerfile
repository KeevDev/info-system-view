# Landing info.systemviewcol.com: Next.js exportado como sitio estático, servido por nginx.
FROM node:20-alpine AS construir
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npx next build

FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=construir /src/out /usr/share/nginx/html
