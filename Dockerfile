FROM node:22.13.1-alpine AS builder

WORKDIR /app
COPY . .

# The image the application runs on. The version of Node.js is part of the name of the image.
FROM gcr.io/distroless/nodejs22-debian12:nonroot

WORKDIR /app
COPY --from=builder /app .

CMD ["src/index.js"]
