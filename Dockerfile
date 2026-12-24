FROM nginx:alpine

WORKDIR /usr/share/nginx/html

RUN mkdir -p css js

COPY index.html ./

COPY *.css ./css/

COPY *.js ./js/

EXPOSE 80
