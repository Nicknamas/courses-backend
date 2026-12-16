FROM node:26.5-alpine AS build

WORKDIR app

COPY package*.json ./

RUN npm ci

COPY ./nest-cli.json ./tsconfig*.json .
COPY ./src ./src

RUN npm run build

EXPOSE 8000

CMD ["node", "dist/main"]
