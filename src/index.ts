import express from 'express';
import { json, urlencoded } from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import app from './app';

const server = express();

server.use(helmet());
server.use(cors());
server.use(json());
server.use(urlencoded({ extended: true }));

server.use('/api', app);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});