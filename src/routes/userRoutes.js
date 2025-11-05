import express from 'express';
import { verifyToken } from '../utils/authMiddlware.js';   
import { getProfile } from '../controllers/userControlller.js';

const router = express.Router();

router.get('/profile', verifyToken, getProfile);

export default router;