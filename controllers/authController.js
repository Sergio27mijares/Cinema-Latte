import { User } from '../models/index.js';
import bcrypt from 'bcryptjs';

export const authController = {
  showLogin: (req, res) => {
    res.render('login');
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      
      if (!user || !(await bcrypt.compare(password, user.password))) {
        req.flash('error', 'Email o contraseña inválidos');
        return res.redirect('/login');
      }
      
      req.session.user = user;
      req.flash('success', 'Bienvenido ' + user.name);
      res.redirect('/');
    } catch (error) {
      req.flash('error', 'Error: ' + error.message);
      res.redirect('/login');
    }
  },

  showRegister: (req, res) => {
    res.render('register');
  },

  register: async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      
      await User.create({ name, email, password: hashedPassword });
      req.flash('success', 'Cuenta creada. Inicia sesión.');
      res.redirect('/login');
    } catch (error) {
      req.flash('error', 'Error: ' + error.message);
      res.redirect('/register');
    }
  },

  logout: (req, res) => {
    req.session.destroy();
    res.redirect('/');
  }
};