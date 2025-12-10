# 📊 Diagrama del Flujo del Carrito de Compras

## 🔄 Flujo Completo de Compra

```
┌─────────────────────────────────────────────────────────────────┐
│                    FLUJO DEL CARRITO DE COMPRAS                  │
└─────────────────────────────────────────────────────────────────┘

1. NAVEGACIÓN DE PRODUCTOS
   ┌─────────────┐
   │   Usuario   │
   │  navega en  │──────────► GET / o GET /products
   │   la web    │            (mainController.products)
   └─────────────┘
          │
          ▼
   ┌──────────────────┐
   │  Lista productos │
   │  con imágenes,   │
   │  precios y botón │
   │ "Agregar al      │
   │   carrito"       │
   └──────────────────┘


2. AGREGAR AL CARRITO
   ┌─────────────┐
   │   Usuario   │
   │  click en   │──────────► POST /cart/add
   │ "Agregar al │            { productId, quantity }
   │  carrito"   │            (cartController.addToCart)
   └─────────────┘
          │
          ▼
   ┌──────────────────┐
   │  Se guarda en    │
   │  req.session     │
   │    .cart[]       │
   │  [{ productId,   │
   │   quantity }]    │
   └──────────────────┘
          │
          ▼
   Redirect a /cart


3. VER CARRITO
   ┌─────────────┐
   │   Usuario   │
   │   ve /cart  │──────────► GET /cart
   └─────────────┘            (cartController.viewCart)
          │
          ▼
   ┌──────────────────────────────────────┐
   │  1. Lee req.session.cart             │
   │  2. Busca productos en BD:           │
   │     Product.findAll({ id: [ids] })   │
   │  3. Combina datos:                   │
   │     - Imagen del producto            │
   │     - Precio del producto            │
   │     - Cantidad del carrito           │
   │     - Calcula subtotales             │
   │  4. Calcula total general            │
   └──────────────────────────────────────┘
          │
          ▼
   ┌──────────────────┐
   │  Renderiza       │
   │  cart.ejs con:   │
   │  - Imágenes      │
   │  - Precios       │
   │  - Cantidades    │
   │  - Subtotales    │
   │  - Total         │
   └──────────────────┘


4. ACTUALIZAR CANTIDAD
   ┌─────────────┐
   │   Usuario   │
   │  cambia la  │──────────► POST /cart/update/:id
   │  cantidad   │            { quantity }
   └─────────────┘            (cartController.updateQuantity)
          │
          ▼
   Actualiza req.session.cart
   Redirect a /cart


5. CHECKOUT (PAGAR)
   ┌─────────────┐
   │   Usuario   │
   │  click en   │──────────► GET /checkout
   │ "Proceder   │            (cartController.checkout)
   │  al pago"   │
   └─────────────┘
          │
          ▼
   ┌──────────────────────────────────────┐
   │  ¿Usuario logueado?                  │
   │  NO → Redirect a /login              │
   │  SÍ → Continuar                      │
   └──────────────────────────────────────┘
          │
          ▼
   ┌──────────────────────────────────────┐
   │  1. Lee carrito de sesión            │
   │  2. Busca productos en BD            │
   │  3. Prepara datos para checkout      │
   │  4. Pasa STRIPE_PUBLIC_KEY           │
   └──────────────────────────────────────┘
          │
          ▼
   ┌──────────────────┐
   │  Renderiza       │
   │  checkout.ejs    │
   │  con:            │
   │  - Resumen orden │
   │  - Form de Stripe│
   │  - Card Element  │
   └──────────────────┘


6. PROCESAR PAGO
   ┌─────────────┐
   │   Usuario   │
   │  ingresa    │
   │  datos de   │
   │   tarjeta   │
   └─────────────┘
          │
          ▼
   ┌──────────────────────────────────────┐
   │  JavaScript en checkout.ejs:         │
   │  1. Captura datos del formulario     │
   │  2. Llama a API:                     │
   └──────────────────────────────────────┘
          │
          ▼
   POST /cart/process-payment
   (cartController.processPayment)
          │
          ▼
   ┌──────────────────────────────────────┐
   │  BACKEND:                            │
   │  1. Lee carrito de sesión            │
   │  2. Busca productos en BD            │
   │  3. Calcula total                    │
   │  4. Crea PaymentIntent con Stripe:   │
   │     stripe.paymentIntents.create()   │
   │  5. Crea Order en BD:                │
   │     - userId                         │
   │     - total                          │
   │     - status: 'pending'              │
   │     - stripePaymentId                │
   │  6. Crea OrderItems en BD            │
   │  7. Retorna clientSecret             │
   └──────────────────────────────────────┘
          │
          ▼
   Responde JSON: { clientSecret, orderId }
          │
          ▼
   ┌──────────────────────────────────────┐
   │  FRONTEND (JavaScript):              │
   │  1. Recibe clientSecret              │
   │  2. Llama a Stripe:                  │
   │     stripe.confirmCardPayment()      │
   │  3. Stripe procesa la tarjeta        │
   └──────────────────────────────────────┘
          │
          ▼
   ┌──────────────────┐
   │  ¿Pago exitoso?  │
   │  NO → Muestra    │
   │       error      │
   │  SÍ → Continuar  │
   └──────────────────┘
          │
          ▼
   POST /cart/confirm-payment
   { orderId }
   (cartController.confirmPayment)
          │
          ▼
   ┌──────────────────────────────────────┐
   │  BACKEND:                            │
   │  1. Busca Order por ID               │
   │  2. Actualiza status: 'paid'         │
   │  3. Limpia carrito: req.session.cart │
   │  4. Responde éxito                   │
   └──────────────────────────────────────┘
          │
          ▼
   Redirect a /order-success/:orderId


7. CONFIRMACIÓN
   ┌─────────────┐
   │   Usuario   │──────────► GET /order-success/:orderId
   └─────────────┘            (cartController.orderSuccess)
          │
          ▼
   ┌──────────────────────────────────────┐
   │  1. Busca Order en BD                │
   │  2. Include OrderItems y Products    │
   │  3. Muestra resumen completo         │
   └──────────────────────────────────────┘
          │
          ▼
   ┌──────────────────┐
   │  order-success   │
   │  .ejs muestra:   │
   │  - # Orden       │
   │  - Estado: Pagado│
   │  - Lista items   │
   │  - Total pagado  │
   │  - Email confirm │
   └──────────────────┘
```

## 💾 Base de Datos

```
┌────────────────────┐
│       Users        │
├────────────────────┤
│ id (PK)            │
│ email              │
│ password           │
│ name               │
└────────────────────┘
          │
          │ 1:N
          │
          ▼
┌────────────────────┐
│      Orders        │
├────────────────────┤
│ id (PK)            │
│ userId (FK) ───────┼──► Users.id
│ total              │
│ status             │ (pending, paid, cancelled)
│ paymentMethod      │ (stripe)
│ stripePaymentId    │
│ customerEmail      │
│ customerName       │
│ createdAt          │
└────────────────────┘
          │
          │ 1:N
          │
          ▼
┌────────────────────┐
│    OrderItems      │
├────────────────────┤
│ id (PK)            │
│ orderId (FK) ──────┼──► Orders.id
│ productId (FK) ────┼──► Products.id
│ quantity           │
│ price              │
│ productName        │
└────────────────────┘
          │
          │ N:1
          │
          ▼
┌────────────────────┐
│     Products       │
├────────────────────┤
│ id (PK)            │
│ name               │
│ description        │
│ price              │
│ image              │
└────────────────────┘
```

## 🔐 Sesión del Usuario

```javascript
req.session = {
  user: {
    id: 1,
    email: "usuario@example.com",
    name: "Usuario"
  },
  cart: [
    { productId: 1, quantity: 2 },
    { productId: 3, quantity: 1 }
  ]
}
```

## 📡 APIs Creadas

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/cart/add` | Agregar producto al carrito |
| GET | `/cart` | Ver carrito con datos completos |
| POST | `/cart/update/:id` | Actualizar cantidad de un item |
| POST | `/cart/remove/:id` | Eliminar item del carrito |
| GET | `/checkout` | Página de checkout |
| POST | `/cart/process-payment` | Crear PaymentIntent y Order |
| POST | `/cart/confirm-payment` | Confirmar pago y actualizar Order |
| GET | `/order-success/:orderId` | Ver confirmación de orden |

## 🎨 Vistas Creadas

| Vista | Descripción |
|-------|-------------|
| `cart.ejs` | Carrito con imágenes, precios, cantidades editables y total |
| `checkout.ejs` | Formulario de pago con Stripe Card Element |
| `order-success.ejs` | Confirmación de compra con detalles de la orden |

---

**Nota:** Este sistema está listo para producción una vez que:
1. Cambies las claves de Stripe de TEST a LIVE
2. Configures un sistema de envío de emails para las confirmaciones
3. Agregues manejo de stock de productos
4. Implementes webhooks de Stripe para seguridad adicional
