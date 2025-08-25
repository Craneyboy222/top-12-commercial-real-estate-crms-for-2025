import AWS from 'aws-sdk';
import { Request, Response } from 'express';
import { logger } from '../utils/logger';

AWS.config.update({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
  region: 'us-west-2'
});

const s3 = new AWS.S3();

export class FileService {
  public async uploadFile(req: Request, res: Response): Promise<Response> {
    try {
      const file = req.file;
      const params = {
        Bucket: 'your-bucket-name',
        Key: file.originalname,
        Body: file.buffer
      };

      s3.upload(params, (err, data) => {
        if (err) {
          logger.error('Error uploading file', err);
          return res.status(500).json({ message: 'Error uploading file' });
        }

        logger.info('File uploaded successfully', data);
        return res.status(200).json({ message: 'File uploaded successfully', data });
      });
    } catch (error) {
      logger.error('Error in file upload', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async deleteFile(req: Request, res: Response): Promise<Response> {
    try {
      const { key } = req.params;
      const params = {
        Bucket: 'your-bucket-name',
        Key: key
      };

      s3.deleteObject(params, (err, data) => {
        if (err) {
          logger.error('Error deleting file', err);
          return res.status(500).json({ message: 'Error deleting file' });
        }

        logger.info('File deleted successfully', data);
        return res.status(200).json({ message: 'File deleted successfully' });
      });
    } catch (error) {
      logger.error('Error in file deletion', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}