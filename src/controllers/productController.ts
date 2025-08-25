import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getCRMList, getCRMDetails } from '../services/crmService';

export const listCRMs = async (req: Request, res: Response): Promise<Response> => {
  try {
    const crms = await getCRMList();
    return res.status(200).json(crms);
  } catch (error) {
    console.error('Error fetching CRM list:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getCRM = async (req: Request, res: Response): Promise<Response> => {
  try {
    const crmId = req.params.id;
    const crm = await getCRMDetails(crmId);

    if (!crm) {
      return res.status(404).json({ message: 'CRM not found' });
    }

    return res.status(200).json(crm);
  } catch (error) {
    console.error('Error fetching CRM details:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};