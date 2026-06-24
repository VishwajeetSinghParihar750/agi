FROM oven/bun:1-alpine AS install
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

FROM oven/bun:1-alpine AS build
WORKDIR /app

COPY --from=install /app/node_modules ./node_modules
COPY . .

RUN bun build ./index.ts --outdir ./dist --target bun

FROM oven/bun:1-alpine

WORKDIR /app

COPY --from=install /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/company ./company

ENV NODE_ENV=production

CMD ["bun", "run", "./dist/index.js"]