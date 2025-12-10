import { Product } from '../models/index.js';

export const mainController = {
  home: async (req, res) => {
    try {
      const products = await Product.findAll({ limit: 6 });
      res.render('index', { products });
    } catch (error) {
      res.status(500).send('Error: ' + error.message);
    }
  },

  products: async (req, res) => {
    try {
      const products = await Product.findAll();
      res.render('products', { products });
    } catch (error) {
      res.status(500).send('Error: ' + error.message);
    }
  },

  productDetail: async (req, res) => {
    try {
      const product = await Product.findByPk(req.params.id);
      if (!product) {
        return res.status(404).send('Producto no encontrado');
      }
      res.render('product-detail', { product });
    } catch (error) {
      res.status(500).send('Error: ' + error.message);
    }
  }
};