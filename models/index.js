import { sequelize } from './sequelize.js';
import { Product } from './product.js';
import { User } from './user.js';
import { Order } from './order.js';
import { OrderItem } from './orderItem.js';

// Definir relaciones
User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

export { sequelize, Product, User, Order, OrderItem };