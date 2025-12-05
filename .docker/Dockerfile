# Stage 1: Build the application
FROM node:18.16.1-alpine3.17 AS build
WORKDIR /app
COPY . ./
RUN yarn install && yarn build

#Stage 2: Create the final lightweight image
FROM nginx:1.25.1-alpine3.17-slim
COPY --from=build /app/build/ /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]