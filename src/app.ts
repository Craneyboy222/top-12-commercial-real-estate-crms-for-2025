import express from 'express';
import { authRouter, crmRouter, reviewRouter, bookmarkRouter } from './routes';

const app = express();

app.use('/auth', authRouter);
app.use('/crms', crmRouter);
app.use('/reviews', reviewRouter);
app.use('/bookmarks', bookmarkRouter);

export default app;