FROM nginx:alpine

RUN apk update && \
    apk upgrade --no-cache
COPY portfolio/dist/ /usr/share/nginx/html/
COPY portfolio/nginx.conf /etc/nginx/conf.d/default.conf

# Write pid elsewhere and change perms of cache folder
RUN sed -i '/^[[:space:]]*pid[[:space:]]/c\pid /tmp/nginx.pid;' /etc/nginx/nginx.conf && \
	chown -R nginx:nginx /var/cache/nginx

USER nginx
EXPOSE 80
