FROM node:22-alpine

WORKDIR /app

RUN apk add --no-cache ca-certificates

COPY package*.json ./

RUN npm ci

COPY tsconfig.json ./
COPY src ./src
COPY global-bundle.pem ./global-bundle.pem

RUN npm run build

EXPOSE 4000

CMD ["node", "dist/index.js"]
