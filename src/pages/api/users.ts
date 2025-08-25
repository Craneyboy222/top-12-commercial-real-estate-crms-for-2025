import express from 'express';
import { getUserProfile } from '../../controllers/userController';
import { authenticateJWT } from '../../middleware/authMiddleware';

const router = express.Router();

router.get('/', authenticateJWT, getUserProfile);

export default router;