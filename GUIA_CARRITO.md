# 🚀 Guía Rápida de Configuración del Carrito de Compras

## ✅ Lo que se ha implementado:

1. **Modelos de Base de Datos:**
   - `Order` - Almacena las órdenes de compra
   - `OrderItem` - Almacena los productos de cada orden

2. **Controlador de Carrito Mejorado:**
   - `viewCart` - Muestra productos con imágenes, precios y totales
   - `addToCart` - Agrega productos al carrito
   - `removeFromCart` - Elimina productos del carrito
   - `updateQuantity` - Actualiza cantidades
   - `checkout` - Página de pago con Stripe
   - `processPayment` - Procesa el pago con Stripe
   - `confirmPayment` - Confirma el pago y guarda la orden
   - `orderSuccess` - Muestra confirmación de compra

3. **Vistas Nuevas:**
   - `cart.ejs` - Carrito con imágenes, precios y totales
   - `checkout.ejs` - Página de pago integrada con Stripe
   - `order-success.ejs` - Confirmación de orden exitosa

4. **Rutas Nuevas:**
   - `POST /cart/update/:id` - Actualizar cantidad
   - `GET /checkout` - Página de checkout
   - `POST /cart/process-payment` - API para crear PaymentIntent
   - `POST /cart/confirm-payment` - API para confirmar pago
   - `GET /order-success/:orderId` - Página de éxito

## 📝 Pasos para probar:

### 1. Configurar Stripe (IMPORTANTE)

1. Ve a https://dashboard.stripe.com/register
2. Crea una cuenta (es gratis para pruebas)
3. Una vez dentro, ve a: Developers > API keys
4. Copia tus claves de TEST:
   - **Publishable key** (empieza con `pk_test_`)
   - **Secret key** (empieza con `sk_test_`)

### 2. Crear archivo .env

```bash
# En PowerShell
copy .env.example .env
```

Edita el archivo `.env` y pega tus claves:

```env
PORT=3000
SESSION_SECRET=mi_secreto_super_seguro_2024

STRIPE_PUBLIC_KEY=pk_test_TU_CLAVE_PUBLICA_AQUI
STRIPE_SECRET_KEY=sk_test_TU_CLAVE_SECRETA_AQUI

DB_STORAGE=database.sqlite
```

### 3. Instalar dependencias y ejecutar

```bash
npm install
npm run seed
npm run dev
```

### 4. Probar el flujo completo

1. **Abrir:** http://localhost:3000
2. **Registrarse:** Crea una cuenta de usuario
3. **Agregar productos:** Click en "Agregar al carrito"
4. **Ver carrito:** Ve a `/cart` - Deberías ver:
   - ✅ Imágenes de productos
   - ✅ Precios individuales
   - ✅ Cantidades editables
   - ✅ Subtotales
   - ✅ Total general
5. **Checkout:** Click en "Proceder al pago"
6. **Pagar:** Usa tarjeta de prueba de Stripe:
   - **Número:** 4242 4242 4242 4242
   - **Fecha:** Cualquier fecha futura (ej: 12/25)
   - **CVC:** Cualquier 3 dígitos (ej: 123)
   - **CP:** Cualquier código (ej: 12345)
7. **Confirmar:** Verás la página de éxito con tu orden

### 5. Verificar en base de datos

Los datos se guardan en `database.sqlite`. Puedes verificar con:

```bash
# Instalar sqlite3 globalmente si no lo tienes
npm install -g sqlite3

# Abrir la base de datos
sqlite3 database.sqlite

# Ver órdenes
SELECT * FROM Orders;

# Ver items de órdenes
SELECT * FROM OrderItems;

# Salir
.quit
```

## 🎨 Personalización

### Cambiar moneda a pesos mexicanos:

En `controllers/cartController.js`, línea ~175:

```javascript
const paymentIntent = await stripe.paymentIntents.create({
  amount: Math.round(total * 100),
  currency: 'mxn', // Cambiar 'usd' por 'mxn'
  metadata: {
    userId: req.session.user.id,
    userEmail: req.session.user.email
  }
});
```

### Agregar más productos:

Edita `seeders/seed.js` y agrega más productos al array, luego ejecuta:

```bash
npm run seed
```

## 🐛 Problemas comunes

**No se muestran imágenes:**
- Asegúrate de que las imágenes estén en `public/images/`
- El nombre debe coincidir con el campo `image` del producto

**Error de Stripe:**
- Verifica que hayas copiado las claves correctamente
- Asegúrate de usar las claves de TEST (empiezan con pk_test_ y sk_test_)

**Error al pagar:**
- Debes estar logueado
- Usa solo las tarjetas de prueba de Stripe

## 📚 Tarjetas de Prueba de Stripe

- **Pago exitoso:** `4242 4242 4242 4242`
- **Pago rechazado:** `4000 0000 0000 0002`
- **Requiere autenticación 3D Secure:** `4000 0025 0000 3155`
- **Fondos insuficientes:** `4000 0000 0000 9995`

Más tarjetas: https://stripe.com/docs/testing#cards

## 🎉 ¡Listo!

Tu carrito de compras está completamente funcional con:
- ✅ Carrito persistente en sesiones
- ✅ Imágenes de productos desde la BD
- ✅ Cálculo automático de totales
- ✅ Integración con Stripe
- ✅ Órdenes guardadas en BD
- ✅ Confirmación de compra

¡Disfruta tu tienda online! 🛍️
