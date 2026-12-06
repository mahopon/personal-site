FROM nginx:alpine

COPY portfolio/dist/ /usr/share/nginx/html/
COPY portfolio/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
