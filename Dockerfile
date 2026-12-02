FROM node:26-alpine

WORKDIR /app

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0

COPY build .
COPY package.json yarn.lock ./

RUN npm install -g corepack \
	&& corepack enable \
	&& yarn install --frozen-lockfile --prod \
	&& yarn cache clean \
	&& npm cache clean --force

CMD ["node", "index.js"]
