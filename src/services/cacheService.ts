import Redis from 'ioredis';
import { logger } from '../utils/logger';

export class CacheService {
  private redis: Redis.Redis;

  constructor() {
    this.redis = new Redis();
  }

  public async setCache(key: string, value: any, ttl: number = 3600): Promise<void> {
    try {
      await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
      logger.info(`Cache set for key: ${key}`);
    } catch (error) {
      logger.error('Error setting cache', error);
    }
  }

  public async getCache(key: string): Promise<any> {
    try {
      const data = await this.redis.get(key);
      logger.info(`Cache retrieved for key: ${key}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      logger.error('Error retrieving cache', error);
      return null;
    }
  }

  public async clearCache(key: string): Promise<void> {
    try {
      await this.redis.del(key);
      logger.info(`Cache cleared for key: ${key}`);
    } catch (error) {
      logger.error('Error clearing cache', error);
    }
  }
}