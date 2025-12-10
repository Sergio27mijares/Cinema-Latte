import { DataTypes } from 'sequelize';
import { sequelize } from './sequelize.js';

export const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  total: { type: DataTypes.FLOAT, allowNull: false },
  status: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    defaultValue: 'pending' // pending, paid, cancelled
  },
  paymentMethod: { type: DataTypes.STRING },
  stripePaymentId: { type: DataTypes.STRING },
  customerEmail: { type: DataTypes.STRING },
  customerName: { type: DataTypes.STRING }
});
