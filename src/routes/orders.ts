import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';
import { Order, User } from '../models'; // Assuming ORM models
import { authenticateJWT, authorizeRole } from '../middleware/auth';
import { logError } from '../middleware/logging';

const router = express.Router();

// Middleware for request validation errors
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Types
interface OrderRequest extends Request {
  user?: any; // Add user type here if using TypeScript types
}

// Create a new order
router.post(
  '/',
  authenticateJWT,
  authorizeRole(['user']),
  [
    body('crmId').isUUID().withMessage('Invalid CRM ID'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  ],
  validateRequest,
  async (req: OrderRequest, res: Response) => {
    try {
      const { crmId, quantity } = req.body;
      const userId = req.user.id;

      const newOrder = await Order.create({
        id: uuidv4(),
        userId,
        crmId,
        quantity,
        createdAt: new Date(),
      });

      res.status(201).json(newOrder);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Get all orders for the authenticated user
router.get(
  '/',
  authenticateJWT,
  authorizeRole(['user']),
  async (req: OrderRequest, res: Response) => {
    try {
      const userId = req.user.id;
      const orders = await Order.findAll({ where: { userId } });
      res.status(200).json(orders);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Get an order by ID
router.get(
  '/:orderId',
  authenticateJWT,
  authorizeRole(['user']),
  [param('orderId').isUUID().withMessage('Invalid Order ID')],
  validateRequest,
  async (req: OrderRequest, res: Response) => {
    try {
      const { orderId } = req.params;
      const userId = req.user.id;

      const order = await Order.findOne({ where: { id: orderId, userId } });

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Update an order
router.put(
  '/:orderId',
  authenticateJWT,
  authorizeRole(['user']),
  [
    param('orderId').isUUID().withMessage('Invalid Order ID'),
    body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  ],
  validateRequest,
  async (req: OrderRequest, res: Response) => {
    try {
      const { orderId } = req.params;
      const userId = req.user.id;
      const updates = req.body;

      const order = await Order.findOne({ where: { id: orderId, userId } });

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      await order.update(updates);

      res.status(200).json(order);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Delete an order
router.delete(
  '/:orderId',
  authenticateJWT,
  authorizeRole(['user']),
  [param('orderId').isUUID().withMessage('Invalid Order ID')],
  validateRequest,
  async (req: OrderRequest, res: Response) => {
    try {
      const { orderId } = req.params;
      const userId = req.user.id;

      const order = await Order.findOne({ where: { id: orderId, userId } });

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      await order.destroy();

      res.status(204).send();
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

export default router;
