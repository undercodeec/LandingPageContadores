# ==============================================
# DOCKERFILE - Frontend LandingPage.ec
# ==============================================
# Multi-stage build to optimize image size

# Stage 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency files first (better cache)
COPY package*.json ./

# Install dependencies
RUN npm ci --legacy-peer-deps

# Copy source code
COPY . .

# Production build
RUN npm run build

# ==============================================
# Stage 2: Nginx server for production
# ==============================================
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build to nginx directory
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start command
CMD ["nginx", "-g", "daemon off;"]
