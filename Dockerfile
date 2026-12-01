FROM node:26-alpine

WORKDIR /app
COPY . .

CMD ["node", "src/index.js"]
