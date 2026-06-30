# ==========================================
# STAGE 1: Build Stage
# ==========================================
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install all dependencies (including devDependencies needed for building)
RUN npm ci

# Copy the rest of the source code
COPY . .

# Build Vite static assets and bundle the server using esbuild
RUN npm run build

# ==========================================
# STAGE 2: Production Runner Stage
# ==========================================
FROM node:20-alpine AS runner

# Set production environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Set the working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install only production-relevant dependencies
RUN npm ci --omit=dev

# Copy compiled assets from builder stage
COPY --from=builder /app/dist ./dist

# Expose the designated port
EXPOSE 3000

# Launch the production Express server
CMD ["npm", "run", "start"]
