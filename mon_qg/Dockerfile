FROM node:22-slim
ARG BUILD_VERSION=2.14.0
ARG BUILD_ARCH=amd64
LABEL io.hass.version="${BUILD_VERSION}" io.hass.type="app" io.hass.arch="${BUILD_ARCH}"
ENV NODE_ENV=production
RUN npm install -g --no-fund --no-audit @anthropic-ai/claude-code@2.1.358 && claude --version
WORKDIR /app
COPY prepare.mjs ./
RUN node prepare.mjs /app/detourage /app/modele && rm prepare.mjs
RUN ONNXRUNTIME_NODE_INSTALL=skip npm install --no-fund --no-audit --no-save onnxruntime-node@1.31.1 && cd node_modules/onnxruntime-node/bin/napi-v* && rm -rf darwin win32 && node -e "require('/app/node_modules/onnxruntime-node')"
COPY serveur.mjs livre.mjs article.mjs connexion.mjs rappels.mjs vetement.mjs silhouette.mjs maison3d.mjs ./
COPY www ./www
RUN mv detourage www/detourage
CMD ["node", "serveur.mjs"]
