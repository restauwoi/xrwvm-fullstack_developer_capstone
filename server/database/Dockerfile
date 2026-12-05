FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js ./
COPY data/car_records.json data/dealerships.json data/reviews.json ./data/
ENV HOST=0.0.0.0
EXPOSE 3030
USER node
CMD ["node", "app.js"]
