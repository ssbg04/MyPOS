import express from 'express';
import { getProducts, getProductByBarcode } from '../controller/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/barcode/:barcode', getProductByBarcode);

export default router;