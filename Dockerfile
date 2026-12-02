FROM node:22.13.0-alpine

WORKDIR /app
COPY . .

CMD ["node", "src/index.js"]
