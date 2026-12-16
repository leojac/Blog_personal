FROM node:22.23.5-alpine AS deps
WORKDIR /app
ENV HUSKY=0
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM deps AS builder
ARG BASE_HREF=/
ARG SITE_URL=
ENV BASE_HREF=$BASE_HREF
ENV SITE_URL=$SITE_URL
COPY . .
RUN npm run verify

FROM nginx:1.30.9-alpine AS production
ARG BASE_HREF=/
ENV BASE_HREF=$BASE_HREF
# La imagen de nginx procesa /etc/nginx/templates/*.template con las variables de entorno.
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=builder /app/dist /usr/share/nginx/html${BASE_HREF}
HEALTHCHECK CMD wget -qO /dev/null "http://127.0.0.1${BASE_HREF}health/" || exit 1
