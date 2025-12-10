import express from 'express';
import expressLayouts from 'express-ejs-layouts';
import session from 'express-session';
import flash from 'connect-flash';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';
import router from './routes/web.js';
import { sequelize } from './models/index.js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('view engine','ejs');
app.set('views', path.join(__dirname,'views'));

// Activar layouts
app.use(expressLayouts);
app.set('layout', 'layout');

app.use(bodyParser.urlencoded({ extended:true }));
app.use(bodyParser.json());
app.use('/public', express.static(path.join(__dirname,'public')));

app.use(session({secret:process.env.SESSION_SECRET || 'cinemalatte_secret',resave:false,saveUninitialized:false}));
app.use(flash());

app.use((req,res,next)=>{
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', router);

const PORT = process.env.PORT || 3000;
sequelize.sync().then(()=> {
  app.listen(PORT, ()=>console.log(`Cinemalatte PRO en http://localhost:${PORT}`));
}).catch(err=>console.error(err));