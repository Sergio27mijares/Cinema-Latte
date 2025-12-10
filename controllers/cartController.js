import { Product, Order, OrderItem } from '../models/index.js';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_your_key_here');

export const cartController = {
  addToCart: (req, res) => {
    const { productId, quantity } = req.body;
    
    if (!req.session.cart) {
      req.session.cart = [];
    }
    
    const existingItem = req.session.cart.find(item => item.productId == productId);
    
    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
    } else {
      req.session.cart.push({ productId, quantity: parseInt(quantity) });
    }
    
    req.flash('success', 'Producto agregado al carrito');
    res.redirect('/cart');
  },

  viewCart: async (req, res) => {
    try {
      const cart = req.session.cart || [];
      
      if (cart.length === 0) {
        return res.render('cart', { cartItems: [], total: 0 });
      }
      
      // Obtener datos completos de los productos
      const productIds = cart.map(item => item.productId);
      const products = await Product.findAll({
        where: { id: productIds }
      });
      
      // Combinar datos del carrito con datos de productos
      const cartItems = cart.map(cartItem => {
        const product = products.find(p => p.id == cartItem.productId);
        if (product) {
          return {
            productId: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            quantity: cartItem.quantity,
            subtotal: product.price * cartItem.quantity
          };
        }
        return null;
      }).filter(item => item !== null);
      
      const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
      
      res.render('cart', { cartItems, total });
    } catch (error) {
      console.error(error);
      req.flash('error', 'Error al cargar el carrito');
      res.redirect('/');
    }
  },

  removeFromCart: (req, res) => {
    const { id } = req.params;
    
    if (req.session.cart) {
      req.session.cart = req.session.cart.filter(item => item.productId != id);
    }
    
    req.flash('success', 'Producto removido del carrito');
    res.redirect('/cart');
  },

  updateQuantity: (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;
    
    if (req.session.cart) {
      const item = req.session.cart.find(item => item.productId == id);
      if (item) {
        item.quantity = parseInt(quantity);
        req.flash('success', 'Cantidad actualizada');
      }
    }
    
    res.redirect('/cart');
  },

  checkout: async (req, res) => {
    try {
      if (!req.session.user) {
        req.flash('error', 'Debes iniciar sesión para realizar una compra');
        return res.redirect('/login');
      }

      const cart = req.session.cart || [];
      
      if (cart.length === 0) {
        req.flash('error', 'Tu carrito está vacío');
        return res.redirect('/cart');
      }
      
      // Obtener datos completos de los productos
      const productIds = cart.map(item => item.productId);
      const products = await Product.findAll({
        where: { id: productIds }
      });
      
      const cartItems = cart.map(cartItem => {
        const product = products.find(p => p.id == cartItem.productId);
        if (product) {
          return {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: cartItem.quantity,
            subtotal: product.price * cartItem.quantity
          };
        }
        return null;
      }).filter(item => item !== null);
      
      const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
      
      res.render('checkout', { 
        cartItems, 
        total,
        stripePublicKey: process.env.STRIPE_PUBLIC_KEY || 'pk_test_your_key_here'
      });
    } catch (error) {
      console.error(error);
      req.flash('error', 'Error al procesar el checkout');
      res.redirect('/cart');
    }
  },

  processPayment: async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ error: 'No autorizado' });
      }

      const cart = req.session.cart || [];
      
      if (cart.length === 0) {
        return res.status(400).json({ error: 'Carrito vacío' });
      }
      
      // Obtener datos completos de los productos
      const productIds = cart.map(item => item.productId);
      const products = await Product.findAll({
        where: { id: productIds }
      });
      
      const cartItems = cart.map(cartItem => {
        const product = products.find(p => p.id == cartItem.productId);
        if (product) {
          return {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: cartItem.quantity,
            subtotal: product.price * cartItem.quantity
          };
        }
        return null;
      }).filter(item => item !== null);
      
      const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

      // Crear PaymentIntent con Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(total * 100), // Stripe usa centavos
        currency: 'usd',
        metadata: {
          userId: req.session.user.id,
          userEmail: req.session.user.email
        }
      });

      // Crear orden en la base de datos
      const order = await Order.create({
        userId: req.session.user.id,
        total: total,
        status: 'pending',
        paymentMethod: 'stripe',
        stripePaymentId: paymentIntent.id,
        customerEmail: req.session.user.email,
        customerName: req.session.user.name
      });

      // Crear items de la orden
      for (const item of cartItems) {
        await OrderItem.create({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          productName: item.name
        });
      }

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        orderId: order.id
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al procesar el pago' });
    }
  },

  confirmPayment: async (req, res) => {
    try {
      const { orderId } = req.body;

      if (!req.session.user) {
        return res.status(401).json({ error: 'No autorizado' });
      }

      const order = await Order.findByPk(orderId);
      
      if (!order || order.userId !== req.session.user.id) {
        return res.status(404).json({ error: 'Orden no encontrada' });
      }

      // Actualizar estado de la orden
      order.status = 'paid';
      await order.save();

      // Limpiar el carrito
      req.session.cart = [];

      res.json({ success: true, orderId: order.id });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al confirmar el pago' });
    }
  },

  orderSuccess: async (req, res) => {
    try {
      const { orderId } = req.params;
      
      if (!req.session.user) {
        req.flash('error', 'Debes iniciar sesión');
        return res.redirect('/login');
      }

      const order = await Order.findOne({
        where: { 
          id: orderId,
          userId: req.session.user.id 
        },
        include: [{
          model: OrderItem,
          include: [Product]
        }]
      });

      if (!order) {
        req.flash('error', 'Orden no encontrada');
        return res.redirect('/');
      }

      res.render('order-success', { order });
    } catch (error) {
      console.error(error);
      req.flash('error', 'Error al cargar la orden');
      res.redirect('/');
    }
  }
};