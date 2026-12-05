FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
COPY package.json server.js relay.js env.js ./
COPY public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
