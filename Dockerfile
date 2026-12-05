FROM node:24-slim

WORKDIR /app

# Install server and client dependencies
COPY server/package*.json ./server/
COPY client/package*.json ./client/
RUN npm --prefix server ci --omit=dev && npm --prefix client ci

# Copy source and build frontend
COPY . .
RUN npm --prefix client run build

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["node", "server/src/index.js"]
