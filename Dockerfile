# Step 1: build
FROM node:18 AS builder

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Step 2: production server
FROM node:18

WORKDIR /app
COPY --from=builder /app ./

RUN npm install -g serve

EXPOSE 3000

CMD ["npx", "next", "start", "-p", "3000", "-H", "0.0.0.0"]
