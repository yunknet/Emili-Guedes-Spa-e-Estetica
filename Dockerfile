# Site estático da Emili Guedes Spa & Estética servido pelo nginx.
# No Easypanel: App > Source: GitHub (este repositório, branch main) > Build: Dockerfile.
# A porta exposta é a 80.
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html styles.css app.js /usr/share/nginx/html/
COPY assets/img /usr/share/nginx/html/assets/img

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
