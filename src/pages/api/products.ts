import express from 'express';
import { getCRMs, getCRMDetail } from '../../controllers/crmController';

const router = express.Router();

router.get('/', getCRMs);
router.get('/:id', getCRMDetail);

export default router;