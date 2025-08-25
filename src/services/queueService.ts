import Queue from 'bull';
import { logger } from '../utils/logger';

export class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('job-queue', {
      redis: {
        host: '127.0.0.1',
        port: 6379
      }
    });

    this.jobQueue.process(this.processJob);
  }

  public async addJob(data: any): Promise<void> {
    try {
      await this.jobQueue.add(data);
      logger.info('Job added to queue');
    } catch (error) {
      logger.error('Error adding job to queue', error);
    }
  }

  private async processJob(job: Queue.Job): Promise<void> {
    try {
      logger.info('Processing job', job.data);
      // Implement job processing logic
    } catch (error) {
      logger.error('Error processing job', error);
    }
  }
}