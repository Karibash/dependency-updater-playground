FROM node:26.15.0-alpine AS builder

WORKDIR /app
COPY . .

# The same version of pnpm as `packageManager` in package.json names.
RUN npm install --global pnpm@12.23.0 && pnpm install --frozen-lockfile --prod

# The image the application runs on. The version of Node.js is part of the name of the image.
FROM gcr.io/distroless/nodejs22-debian12:nonroot

WORKDIR /app
COPY --from=builder /app .

CMD ["src/index.js"]
