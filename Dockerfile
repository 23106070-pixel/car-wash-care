FROM node:18-slim

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package.json package-lock.json ./

# Install deps
RUN npm ci --only=production || npm install --only=production

# Copy app files
COPY . .

# Expose port
EXPOSE 5000

# Start the server
CMD ["node", "server/server.js"]
