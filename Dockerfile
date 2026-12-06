FROM nginx:alpine

COPY portfolio/dist/ /usr/share/nginx/html/

EXPOSE 80
