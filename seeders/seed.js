import { sequelize } from '../models/index.js';
import { Product } from '../models/product.js';
import { User } from '../models/user.js';
import bcrypt from 'bcryptjs';

async function seed(){
  await sequelize.sync({ force:true });
  const products = [
    {name:'Latte Star Wars', description:'Latte temático de la fuerza', price:80, image:'latte1.png'},
    {name:'Café Marvel', description:'Fusión energética Avengers', price:75, image:'marvel.png'},
    {name:'Capuccino Gamer', description:'Energía para maratones de gaming', price:85, image:'gamer.png'},
    {name:'Espresso Tron', description:'Oscuro y potente', price:65, image:'tron.png'},
    {name:'Mocha Pixel', description:'Chocolate & pixel art', price:90, image:'pixel.png'}
  ];
  for(const p of products) await Product.create(p);
  const adminPass = bcrypt.hashSync('admin123',10);
  await User.create({name:'Admin',email:'admin@cinemalatte.test',password:adminPass,role:'admin'});
  console.log('Seed completado');
  process.exit(0);
}
seed();
