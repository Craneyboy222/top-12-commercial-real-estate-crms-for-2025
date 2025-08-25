import Stripe from 'stripe';
import { Request, Response } from 'express';
import { logger } from '../utils/logger';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export class PaymentService {
  public async createCharge(req: Request, res: Response): Promise<Response> {
    try {
      const { amount, currency, source } = req.body;
      const charge = await stripe.charges.create({
        amount,
        currency,
        source
      });

      logger.info('Charge created successfully', charge);
      return res.status(200).json(charge);
    } catch (error) {
      logger.error('Error creating charge', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async handleWebhook(req: Request, res: Response): Promise<Response> {
    const sig = req.headers['stripe-signature'];
    try {
      const event = stripe.webhooks.constructEvent(req.body, sig!, 'your-webhook-secret');
      logger.info('Webhook received', event);

      // Handle the event

      return res.status(200).send();
    } catch (error) {
      logger.error('Error handling webhook', error);
      return res.status(400).send(`Webhook Error: ${error.message}`);
    }
  }
}