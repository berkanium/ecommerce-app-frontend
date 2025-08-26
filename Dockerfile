FROM node:18-alpine

WORKDIR /app
 
COPY package*.json ./
 
RUN npm ci 

COPY . .

# Port expose et
EXPOSE 3000

# Start development server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]