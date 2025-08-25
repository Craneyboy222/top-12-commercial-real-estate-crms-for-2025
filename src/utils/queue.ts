import { Queue, Worker } from 'bullmq';

const queue = new Queue('emailQueue');

export const addEmailToQueue = (emailData: any) => {
  queue.add('sendEmail', emailData);
};

const worker = new Worker('emailQueue', async job => {
  // Process job
});