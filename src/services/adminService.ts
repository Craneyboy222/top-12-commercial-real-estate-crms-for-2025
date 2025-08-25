import { User } from '../models/User';
import { Role } from '../models/Role';
import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { logger } from '../utils/logger';

export class AdminService {
  private userRepository = getRepository(User);
  private roleRepository = getRepository(Role);

  public async assignRole(req: Request, res: Response): Promise<Response> {
    try {
      const { userId, roleName } = req.body;
      const user = await this.userRepository.findOne(userId);
      const role = await this.roleRepository.findOne({ name: roleName });

      if (!user || !role) {
        logger.error('User or role not found');
        return res.status(404).json({ message: 'User or role not found' });
      }

      user.roles = [...user.roles, role];
      await this.userRepository.save(user);

      logger.info(`Assigned role ${roleName} to user ${userId}`);
      return res.status(200).json({ message: 'Role assigned successfully' });
    } catch (error) {
      logger.error('Error assigning role', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async removeRole(req: Request, res: Response): Promise<Response> {
    try {
      const { userId, roleName } = req.body;
      const user = await this.userRepository.findOne(userId, { relations: ['roles'] });
      
      if (!user) {
        logger.error('User not found');
        return res.status(404).json({ message: 'User not found' });
      }

      user.roles = user.roles.filter(role => role.name !== roleName);
      await this.userRepository.save(user);

      logger.info(`Removed role ${roleName} from user ${userId}`);
      return res.status(200).json({ message: 'Role removed successfully' });
    } catch (error) {
      logger.error('Error removing role', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async getUsers(req: Request, res: Response): Promise<Response> {
    try {
      const users = await this.userRepository.find({ relations: ['roles'] });
      logger.info('Fetched all users');
      return res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}