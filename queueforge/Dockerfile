FROM node:22-bookworm-slim AS test
WORKDIR /app
COPY package.json ./
RUN npm install
COPY src ./src
COPY test ./test
RUN npm test
FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --ignore-scripts
COPY src ./src
RUN mkdir -p /data/queue && chown -R node:node /app /data/queue
USER node
ENV QUEUE_DIR=/data/queue
VOLUME ["/data/queue"]
ENTRYPOINT ["node", "src/worker.js"]
