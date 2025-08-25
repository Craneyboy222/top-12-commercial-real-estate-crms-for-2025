import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, isAdmin } from '../middleware/authMiddleware';
import { addCRM, updateCRM, deleteCRM, getCRM, getAllCRMs } from '../controllers/crmController';
import { logError } from '../middleware/errorLogger';

const router = express.Router();

// Validation error handler
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all CRMs
router.get('/', verifyToken, async (req: Request, res: Response) => {
  try {
    const crms = await getAllCRMs();
    res.status(200).json(crms);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get CRM by ID
router.get('/:id', verifyToken, [
  param('id').isUUID().withMessage('Invalid CRM ID format'),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const crm = await getCRM(id);
    if (!crm) {
      return res.status(404).json({ message: 'CRM not found' });
    }
    res.status(200).json(crm);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Add new CRM
router.post('/', verifyToken, isAdmin, [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('features').isString().notEmpty().withMessage('Features are required'),
  body('pricing').isString().notEmpty().withMessage('Pricing information is required'),
  body('website_url').isURL().withMessage('Invalid website URL'),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const { name, features, pricing, website_url } = req.body;
    const newCRM = await addCRM({ name, features, pricing, website_url });
    res.status(201).json(newCRM);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update CRM
router.put('/:id', verifyToken, isAdmin, [
  param('id').isUUID().withMessage('Invalid CRM ID format'),
  body('name').optional().isString(),
  body('features').optional().isString(),
  body('pricing').optional().isString(),
  body('website_url').optional().isURL(),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedCRM = await updateCRM(id, updates);
    if (!updatedCRM) {
      return res.status(404).json({ message: 'CRM not found' });
    }
    res.status(200).json(updatedCRM);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete CRM
router.delete('/:id', verifyToken, isAdmin, [
  param('id').isUUID().withMessage('Invalid CRM ID format'),
  validateRequest
], async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await deleteCRM(id);
    if (!deleted) {
      return res.status(404).json({ message: 'CRM not found' });
    }
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
