# Cinemalatte PRO - E-commerce Completo

Tienda online con carrito de compras, procesamiento de pagos con Stripe, y gestión de productos.

## Características

- Sistema de autenticación (login/registro)
- Carrito de compras con sesiones
- Procesamiento de pagos con Stripe
- Gestión de productos con imágenes
- Órdenes guardadas en base de datos
- Panel de administración
- Base de datos SQLite 

## Requisitos Previos

- Node.js v16 o superior
- Cuenta de Stripe (para pagos): https://stripe.com

## 🔧 Instalación

1. **Clonar o descomprimir el proyecto:**
   ```bash
   git clone https://github.com/Sergio27mijares/CinemaLatte..git
   cd CINEMALATTE_GEEK
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   
   Copia el archivo `.env.example` a `.env`:
   ```bash
   copy .env.example .env
   ```
   
   Edita el archivo `.env` y agrega tus claves de Stripe:
   ```env
   PORT=3000
   SESSION_SECRET=cinemalatte_secret_key_change_this
   
   # Obtén tus claves en: https://dashboard.stripe.com/test/apikeys
   STRIPE_PUBLIC_KEY=pk_test_tu_clave_publica_aqui
   STRIPE_SECRET_KEY=sk_test_tu_clave_secreta_aqui
   ```

4. **Agregar imágenes de productos:**
   
   Coloca las imágenes de tus productos en la carpeta:
   ```
   public/images/
   ```

5. **Ejecutar el seeder (datos iniciales):**
   ```bash
   npm run seed
   ```
   
   Esto creará:
   - Usuario admin: `admin@cinemalatte.test` / `admin123`
   - Productos de ejemplo

6. **Iniciar el servidor:**
   ```bash
   npm run dev
   ```

7. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## Uso del Carrito de Compras

### Como Cliente:

1. **Navegar productos:** Ve a la página principal o `/products`
2. **Agregar al carrito:** Haz clic en "Agregar al carrito" en cualquier producto
3. **Ver carrito:** Haz clic en el enlace del carrito o ve a `/cart`
4. **Actualizar cantidad:** Modifica la cantidad directamente en el carrito
5. **Proceder al pago:** Haz clic en "Proceder al pago"
6. **Completar pago:** 
   - Debes estar logueado
   - Ingresa los datos de la tarjeta de prueba de Stripe:
     - Número: `4242 4242 4242 4242`
     - Fecha: Cualquier fecha futura
     - CVC: Cualquier 3 dígitos
     - Código postal: Cualquier número
7. **Confirmación:** Verás la página de éxito con los detalles de tu orden

### Tarjetas de Prueba de Stripe:

- **Pago exitoso:** `4242 4242 4242 4242`
- **Pago rechazado:** `4000 0000 0000 0002`
- **Requiere autenticación:** `4000 0025 0000 3155`

## Estructura del Proyecto

```
CINEMALATTE_GEEK/
├── app.js                 # Aplicación principal
├── package.json           # Dependencias
├── .env                   # Variables de entorno (no incluido en git)
├── models/                # Modelos de base de datos
│   ├── index.js          # Exporta todos los modelos
│   ├── user.js           # Modelo de usuario
│   ├── product.js        # Modelo de producto
│   ├── order.js          # Modelo de orden
│   └── orderItem.js      # Modelo de items de orden
├── controllers/           # Lógica de negocio
│   ├── mainController.js
│   ├── authController.js
│   ├── cartController.js #  Lógica del carrito y pagos
│   └── adminController.js
├── routes/
│   └── web.js            # Rutas de la aplicación
├── views/                # Vistas EJS
│   ├── cart.ejs          # Vista del carrito
│   ├── checkout.ejs      # Página de checkout
│   ├── order-success.ejs # Confirmación de orden
│   ├── index.ejs
│   ├── products.ejs
│   ├── product-detail.ejs
│   └── admin/
└── public/               # Archivos estáticos
    ├── images/           # Imágenes de productos
    ├── css/
    └── audio/
```

## Base de Datos

El proyecto usa SQLite por defecto. Las tablas se crean automáticamente:

- **Users:** Usuarios y administradores
- **Products:** Catálogo de productos
- **Orders:** Órdenes de compra
- **OrderItems:** Items de cada orden

## Usuarios de Prueba

Después de ejecutar `npm run seed`:

**Administrador:**
- Email: `admin@cinemalatte.test`
- Password: `admin123`

## Personalización

### Cambiar Colores:
Edita `public/css/style.css`

### Agregar Productos:
1. Usa el panel de admin: `/admin`
2. O edita `seeders/seed.js` y vuelve a ejecutar `npm run seed`

### Cambiar Moneda:
En `controllers/cartController.js`, busca `currency: 'usd'` y cámbialo por tu moneda (ej: `'mxn'`, `'eur'`)

## Solución de Problemas

**Error: STRIPE_SECRET_KEY no configurada**
- Asegúrate de crear el archivo `.env` con tus claves de Stripe

**No se muestran las imágenes**
- Verifica que las imágenes estén en `public/images/`
- El nombre del archivo debe coincidir con el campo `image` del producto en la BD

**Error al procesar el pago**
- Usa las tarjetas de prueba de Stripe
- Verifica que estés usando las claves de TEST (empiezan con `pk_test_` y `sk_test_`)

## 📝 Licencia

Este proyecto es de código abierto.

## 👨‍💻 Autor

Sergio Mijares - CinemaLatte
