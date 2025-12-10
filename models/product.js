import { DataTypes } from 'sequelize';
import { sequelize } from './sequelize.js';

export const Product = sequelize.define('Product',{
  id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
  name:{type:DataTypes.STRING,allowNull:false},
  description:{type:DataTypes.TEXT},
  price:{type:DataTypes.FLOAT,allowNull:false,defaultValue:0},
  image:{type:DataTypes.STRING}
});