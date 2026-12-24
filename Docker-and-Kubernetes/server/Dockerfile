FROM node:22-alpine AS builder

WORKDIR /builder-app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

RUN npm run build

FROM node:22-alpine AS runner

WORKDIR /app

COPY --from=builder /builder-app/package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /builder-app/dist ./dist

CMD ["node", "dist/server.js"]