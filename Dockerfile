FROM node:23-slim AS build

WORKDIR /app

COPY package.json ./
COPY yarn.lock ./
COPY .yarn* ./

RUN corepack enable
RUN yarn set version berry
RUN yarn install
COPY . ./
ENV VITE_API_URL="https://sdp2-backend.kittycloud.eu/api"
RUN yarn build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
