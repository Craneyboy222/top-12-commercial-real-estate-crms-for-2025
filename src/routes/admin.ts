import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin } from '../middleware/auth';
import { addCRM, updateCRM, deleteCRM, listReviews, deleteReview } from '../controllers/admin';
import { logError } from '../middleware/logger';

const router = express.Router();

// Middleware to validate request and handle errors
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin authentication middleware
router.use(authenticateAdmin);

/**
 * @route POST /admin/crms
 * @desc Add a new CRM listing
 * @access Admin
 */
router.post('/crms', [
  body('name').isString().notEmpty(),
  body('features').isString().notEmpty(),
  body('pricing').isString().notEmpty(),
  body('website_url').isURL(),
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const crm = await addCRM(req.body);
    res.status(201).json(crm);
  } catch (error) {
    logError(error);
    next(error);
  }
});

/**
 * @route PUT /admin/crms/:id
 * @desc Update a CRM listing
 * @access Admin
 */
router.put('/crms/:id', [
  param('id').isUUID(),
  body('name').optional().isString(),
  body('features').optional().isString(),
  body('pricing').optional().isString(),
  body('website_url').optional().isURL(),
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedCRM = await updateCRM(req.params.id, req.body);
    res.status(200).json(updatedCRM);
  } catch (error) {
    logError(error);
    next(error);
  }
});

/**
 * @route DELETE /admin/crms/:id
 * @desc Delete a CRM listing
 * @access Admin
 */
router.delete('/crms/:id', [
  param('id').isUUID(),
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteCRM(req.params.id);
    res.status(204).send();
  } catch (error) {
    logError(error);
    next(error);
  }
});

/**
 * @route GET /admin/reviews
 * @desc List all reviews
 * @access Admin
 */
router.get('/reviews', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reviews = await listReviews();
    res.status(200).json(reviews);
  } catch (error) {
    logError(error);
    next(error);
  }
});

/**
 * @route DELETE /admin/reviews/:id
 * @desc Delete a review
 * @access Admin
 */
router.delete('/reviews/:id', [
  param('id').isUUID(),
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteReview(req.params.id);
    res.status(204).send();
  } catch (error) {
    logError(error);
    next(error);
  }
});

export default router;
