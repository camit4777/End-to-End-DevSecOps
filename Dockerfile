FROM node:22-alpine

# Install available Alpine security updates.
RUN apk upgrade --no-cache

WORKDIR /app

COPY package.json ./
COPY src ./src
COPY tests ./tests

ENV NODE_ENV=production
ENV PORT=3000

# The app runs with Node directly; npm is not needed in the runtime image.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

USER node

EXPOSE 3000

CMD ["node", "src/app.js"]
