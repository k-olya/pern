FROM node:22-alpine

# Create app directory
WORKDIR /opt/app

# Install dependencies if package.json exists
COPY package*.json ./
RUN npm install

# Default command (can be overridden in docker-compose.yml)
CMD ["npm", "start"]
