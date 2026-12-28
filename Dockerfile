FROM harbor.isds-sharif.ir/v1-images/node:20-alpine3.20 AS base
RUN sed -i 's/v3.20/v3.22/g' /etc/apk/repositories \
 && apk update \
 && apk add --no-cache --upgrade nodejs npm \
 && ln -sf /usr/bin/node /usr/local/bin/node \
 && ln -sf /usr/bin/npm /usr/local/bin/npm \
 && ln -sf /usr/bin/npx /usr/local/bin/npx

FROM base AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --fetch-retries=5 --fetch-retry-mintimeout=10000 --fetch-retry-maxtimeout=120000
COPY . .
ARG CMS_PG_HOST=db
ARG CMS_PG_PORT=5432
ARG CMS_PG_DATABASE=isds
ARG CMS_PG_USER=isds
ARG CMS_PG_PASSWORD=isds
ARG CMS_ENCRYPTION_KEY=MDEyMzQ1Njc4OWFiY2RlZg==
ARG DATABASE_URL=postgres://isds:isds@db:5432/isds
ENV CMS_PG_HOST=$CMS_PG_HOST \
    CMS_PG_PORT=$CMS_PG_PORT \
    CMS_PG_DATABASE=$CMS_PG_DATABASE \
    CMS_PG_USER=$CMS_PG_USER \
    CMS_PG_PASSWORD=$CMS_PG_PASSWORD \
    CMS_ENCRYPTION_KEY=$CMS_ENCRYPTION_KEY \
    DATABASE_URL=$DATABASE_URL
RUN npm run build

FROM base AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321 \
    LMS_UPLOAD_DIR=/app/uploads
COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/studiocms.config.mjs ./studiocms.config.mjs
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/uploads
EXPOSE 4321
CMD ["sh", "-lc", "./node_modules/.bin/studiocms migrate --latest && node ./dist/server/entry.mjs"]
