import express from 'express';
import { mainController } from '../controllers/mainController.js';
import { authController } from '../controllers/authController.js';
import { cartController } from '../controllers/cartController.js';

const router = express.Router();

// Rutas principales
router.get('/', mainController.home);
router.get('/products', mainController.products);
router.get('/product/:id', mainController.productDetail);

// Rutas de carrito
router.post('/cart/add', cartController.addToCart);
router.get('/cart', cartController.viewCart);
router.post('/cart/remove/:id', cartController.removeFromCart);
router.post('/cart/update/:id', cartController.updateQuantity);

// Rutas de checkout y pago
router.get('/checkout', cartController.checkout);
router.post('/cart/process-payment', cartController.processPayment);
router.post('/cart/confirm-payment', cartController.confirmPayment);
router.get('/order-success/:orderId', cartController.orderSuccess);

// Rutas de autenticación
router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.get('/register', authController.showRegister);
router.post('/register', authController.register);
router.get('/logout', authController.logout);

export default router;