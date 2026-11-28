# Build stage
FROM node:20-alpine AS build

WORKDIR /usr/src/nodeapp

RUN chown -R node:node /usr/src/nodeapp

USER node

COPY --chown=node:node package.json tsconfig*.json yarn.lock ./

RUN yarn install --frozen-lockfile

COPY --chown=node:node src src

RUN yarn run build

# Production stage
FROM node:20-alpine

WORKDIR /usr/src/nodeapp

RUN chown -R node:node /usr/src/nodeapp

COPY --chown=node:node package.json yarn.lock ./

RUN yarn install --frozen-lockfile --production=true

USER node

COPY --chown=node:node --from=build /usr/src/nodeapp/build ./build

EXPOSE 4000

CMD [ "node", "build/app.js" ]
