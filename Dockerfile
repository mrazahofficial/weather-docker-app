# 1. Use the official Node image
FROM node:18-slim

# 2. Create app directory
WORKDIR /usr/src/app

# 3. Copy dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the rest of your code
COPY . .

# 5. The port the app uses
EXPOSE 3000

# 6. Start the app
CMD [ "node", "server.js" ]
