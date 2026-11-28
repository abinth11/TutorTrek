# Build stage
FROM node:20-alpine AS build

WORKDIR /usr/src/reactapp

RUN chown -R node:node /usr/src/reactapp

USER node

ARG REACT_APP_API_BASE_URL
ARG REACT_APP_CLIENT_ID
ARG REACT_APP_REDIRECT_URI
ARG REACT_APP_STRIPE_PUBLISHABLE_KEY

ENV REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL
ENV REACT_APP_CLIENT_ID=$REACT_APP_CLIENT_ID
ENV REACT_APP_REDIRECT_URI=$REACT_APP_REDIRECT_URI
ENV REACT_APP_STRIPE_PUBLISHABLE_KEY=$REACT_APP_STRIPE_PUBLISHABLE_KEY

COPY --chown=node:node package.json tsconfig.json tailwind.config.js postcss.config.js yarn.lock ./

RUN yarn install --frozen-lockfile

COPY --chown=node:node src src
COPY --chown=node:node public public

RUN yarn run build

# Production stage
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /usr/src/reactapp/build /usr/share/nginx/html

RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / {\n    try_files $uri /index.html;\n  }\n}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
