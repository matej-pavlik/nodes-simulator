FROM node:22.22.0
WORKDIR /fe
ARG VITE_API_URL
COPY frontend/package-lock.json frontend/package.json ./
RUN npm ci
COPY frontend ./
RUN npm run build

FROM node:22.22.0
WORKDIR /home/node/app
COPY backend/package-lock.json backend/package.json ./
RUN npm ci
COPY backend ./
RUN npm run build
COPY --from=0 /fe/dist ./public
CMD ["npm", "start"]