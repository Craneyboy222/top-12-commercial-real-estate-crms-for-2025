import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { addCRM, updateCRM, deleteCRM } from '../services/adminService';

export const addCRM = async (req: Request, res: Response): Promise<Response> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, features, pricing, websiteUrl } = req.body;
    const crm = await addCRM(name, features, pricing, websiteUrl);
    return res.status(201).json(crm);
  } catch (error) {
    console.error('Error adding CRM:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateCRM = async (req: Request, res: Response): Promise<Response> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const crmId = req.params.id;
    const { name, features, pricing, websiteUrl } = req.body;
    const updatedCRM = await updateCRM(crmId, name, features, pricing, websiteUrl);
    return res.status(200).json(updatedCRM);
  } catch (error) {
    console.error('Error updating CRM:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteCRM = async (req: Request, res: Response): Promise<Response> => {
  try {
    const crmId = req.params.id;
    await deleteCRM(crmId);
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting CRM:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};