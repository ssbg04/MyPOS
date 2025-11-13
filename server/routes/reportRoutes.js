// routes/reportRoutes.js
import express from 'express';
import reportCtrl from '../controller/reportController.js';

const router = express.Router();

// Summary cards: total orders, sales, refunds
router.get('/summary', reportCtrl.getSummary);

// Sales trend (yearly months or monthly days)
router.get('/sales-trend', reportCtrl.getSalesTrend);

// Payment methods (pie chart data)
router.get('/payment-methods', reportCtrl.getPaymentMethods);

// Top products
router.get('/top-products', reportCtrl.getTopProducts);

export default router;
