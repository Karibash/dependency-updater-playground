FROM node:22.13.1-alpine

WORKDIR /app
COPY . .

CMD ["node", "src/index.js"]
