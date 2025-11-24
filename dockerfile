FROM node:alpine3.18

workdir /usr/src/app

copy package*.json ./

RUN npm install

RUN npm install express

COPY . .

EXPOSE 3000

CMD [ "node", "server.js" ]