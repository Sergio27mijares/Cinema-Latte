import { Product } from '../models/product.js';
export const adminIndex = async (req,res)=>{
  const products = await Product.findAll();
  res.render('admin/index',{products});
};
export const createProductForm = (req,res)=>res.render('admin/create');
export const createProduct = async (req,res)=>{
  const {name,description,price,image} = req.body;
  await Product.create({name,description,price,image});
  req.flash('success','Producto creado');
  res.redirect('/admin');
};
export const editForm = async (req,res)=>{
  const product = await Product.findByPk(req.params.id);
  res.render('admin/edit',{product});
};
export const updateProduct = async (req,res)=>{
  const {name,description,price,image} = req.body;
  await Product.update({name,description,price,image},{where:{id:req.params.id}});
  req.flash('success','Producto actualizado');
  res.redirect('/admin');
};
export const deleteProduct = async (req,res)=>{
  await Product.destroy({where:{id:req.params.id}});
  req.flash('success','Producto eliminado');
  res.redirect('/admin');
};
