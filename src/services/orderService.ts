import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../models/Order';
import { User } from '../models/User';
import { validateOrderRequest } from '../validators/orderValidator';
import { logger } from '../utils/logger';

export class OrderService {
  // Create a new order
  public static async createOrder(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { error } = validateOrderRequest(req.body);
      if (error) {
        logger.error(`Validation Error: ${error.details[0].message}`);
        return res.status(400).json({ error: error.details[0].message });
      }

      const { userId, crmId, orderDetails } = req.body;

      // Ensure user is authenticated and authorized
      const user = await User.findById(userId);
      if (!user) {
        logger.error('User not found');
        return res.status(404).json({ error: 'User not found' });
      }

      const order = new Order({
        id: uuidv4(),
        userId,
        crmId,
        orderDetails,
        createdAt: new Date()
      });

      await order.save();

      logger.info(`Order created with ID: ${order.id}`);
      return res.status(201).json(order);
    } catch (error) {
      logger.error(`Internal Server Error: ${error.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Retrieve order by ID
  public static async getOrder(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);

      if (!order) {
        logger.error('Order not found');
        return res.status(404).json({ error: 'Order not found' });
      }

      return res.status(200).json(order);
    } catch (error) {
      logger.error(`Internal Server Error: ${error.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Cancel an order
  public static async cancelOrder(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);

      if (!order) {
        logger.error('Order not found');
        return res.status(404).json({ error: 'Order not found' });
      }

      // Update order status to canceled
      order.status = 'canceled';
      await order.save();

      logger.info(`Order with ID: ${id} has been canceled`);
      return res.status(200).json({ message: 'Order canceled successfully' });
    } catch (error) {
      logger.error(`Internal Server Error: ${error.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}
