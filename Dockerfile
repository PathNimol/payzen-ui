# Stage 1: Build React app
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json yarn.lock ./
# Install dependencies for native modules (if needed)
RUN apk add --no-cache python3 make g++ && yarn install --frozen-lockfile
COPY . .
ENV NODE_ENV=production
# Fail explicitly if build fails
RUN yarn build || exit 1
# Debug: List contents of /app
RUN ls -la /app
# Debug: List contents of /app/build if it exists
RUN ls -la /app/build || echo "Build directory not found"

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]