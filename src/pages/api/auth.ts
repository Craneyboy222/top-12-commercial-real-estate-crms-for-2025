import express from 'express';
import { authenticateUser, createUser } from '../../controllers/authController';

const router = express.Router();

router.post('/register', createUser);
router.post('/login', authenticateUser);

export default router;