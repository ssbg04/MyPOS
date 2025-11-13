import express from 'express';
import { getSales, createSale, voidSale, refundSale } from '../controller/salesController.js';

const router = express.Router();

router.get('/', getSales);
router.post('/', createSale);
router.patch('/:sale_id/void', voidSale);
router.patch('/:sale_id/refund', refundSale);

export default router;