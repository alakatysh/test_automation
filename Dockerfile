FROM mcr.microsoft.com/playwright:v1.65.1-noble
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV TZ=Europe/Kyiv
ENV CI=true
CMD ["npm", "run", "test:lab9"]
