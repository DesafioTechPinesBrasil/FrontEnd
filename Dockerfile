
FROM node:20-alpine

WORKDIR /app
COPY package.json vite.config.js index.html ./
COPY src ./src

ENV VITE_API_URL=${VITE_API_URL}
RUN npm install && npm run build

EXPOSE 5173
CMD ["npm","run","preview"]
