import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { submitReview, getReviewsForCRM } from '../services/reviewService';

export const submitReview = async (req: Request, res: Response): Promise<Response> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, crmId, rating, comment } = req.body;
    const review = await submitReview(userId, crmId, rating, comment);
    return res.status(201).json(review);
  } catch (error) {
    console.error('Error submitting review:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getReviews = async (req: Request, res: Response): Promise<Response> => {
  try {
    const crmId = req.params.crm_id;
    const reviews = await getReviewsForCRM(crmId);
    return res.status(200).json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};