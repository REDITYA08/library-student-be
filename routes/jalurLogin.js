import express from 'express';
import { login } from '../controllers/logikaLogin.js';

const router = express.Router();

// Menghubungkan alamat URL login dengan fungsinya
router.post('/login', login);

export default router;