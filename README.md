# COCO - Smart Lunches for Little Explorers

A modern, playful, and clean e-commerce landing page for COCO - an eco-friendly kids' lunchware brand.

![COCO Brand](./src/assets/logo.png)

## Features

- **Hero Section**: Eye-catching introduction with brand messaging
- **Product Grid**: Responsive product cards with filtering (Lunch Boxes / Accessories)
- **Shopping Cart**: Add to cart, quantity management, persistent storage
- **Checkout Flow**: Complete checkout with shipping form
- **Payment Integration**: Mollie payments (iDEAL, Cards, Bancontact, SEPA)
- **Order Management**: Success/failure pages with order details
- **Insights Section**: "Why COCO?" pillars highlighting safety, sustainability, and kid independence
- **Newsletter Signup**: Email subscription with discount incentive
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Modern UI**: Rounded corners, soft shadows, and plenty of white space

## Tech Stack

- **Frontend**: Angular 17 (Standalone Components)
- **Backend**: Node.js + Express
- **Payments**: Mollie (iDEAL, Cards, Bancontact, SEPA)
- **Styling**: Tailwind CSS
- **Icons**: SVG (inline)
- **Fonts**: Inter & Outfit (Google Fonts)

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Charcoal | `#2D2D2D` | Primary text, buttons |
| Off-White | `#FAF9F6` | Backgrounds |
| Cream | `#F5F3EE` | Secondary backgrounds |
| Earthy Green | `#7B9E87` | Accent, CTAs |
| Soft Peach | `#F5C6AA` | Accent, highlights |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Mollie account (for payments)

### Installation

```bash
# Install all dependencies (frontend + backend)
npm run install:all

# Or install separately:
npm install           # Frontend
cd server && npm install  # Backend
```

### Configuration

1. **Set up Mollie API keys**:
   ```bash
   # Copy the example env file
   cp server/.env.example server/.env
   
   # Edit server/.env and add your Mollie API key
   MOLLIE_API_KEY=test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

2. **Get your Mollie API key**:
   - Sign up at [mollie.com](https://mollie.com)
   - Go to Dashboard > Developers > API keys
   - Use `test_` key for development, `live_` for production

### Running the Application

```bash
# Start both frontend and backend
npm run start:all

# Or start separately in two terminals:
npm run start         # Frontend (http://localhost:4200)
npm run start:server  # Backend (http://localhost:3000)
```

The application will be available at `http://localhost:4200`.

### Build for Production

```bash
# Build both frontend and backend
npm run build:all

# Or build separately:
npm run build         # Frontend -> dist/coco-landing
npm run build:server  # Backend -> server/dist
```

## Project Structure

```
coco/
├── src/                          # Angular frontend
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── hero/
│   │   │   ├── product-grid/
│   │   │   ├── checkout/         # Checkout page
│   │   │   ├── order-success/    # Payment success page
│   │   │   ├── order-failed/     # Payment failure page
│   │   │   ├── insights/
│   │   │   └── footer/
│   │   ├── services/
│   │   │   ├── cart.service.ts   # Shopping cart state
│   │   │   └── order.service.ts  # Order API calls
│   │   ├── models/
│   │   │   └── product.model.ts  # TypeScript interfaces
│   │   ├── pages/
│   │   │   └── home/
│   │   ├── app.routes.ts         # Angular routing
│   │   └── app.component.ts
│   ├── assets/
│   │   └── IMAGES.md
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── server/                       # Node.js backend
│   ├── src/
│   │   ├── index.ts              # Express server
│   │   ├── routes/
│   │   │   ├── orders.ts         # Order endpoints
│   │   │   └── webhooks.ts       # Mollie webhooks
│   │   ├── services/
│   │   │   └── mollie.service.ts # Mollie API wrapper
│   │   ├── models/
│   │   │   └── order.model.ts    # Order types
│   │   └── store/
│   │       └── orders.store.ts   # In-memory order storage
│   ├── package.json
│   └── .env                      # Environment variables
├── proxy.conf.json               # API proxy config
├── angular.json
├── package.json
├── tailwind.config.js
└── README.md
```

## Payment Integration (Mollie)

### Supported Payment Methods

- **iDEAL** - Dutch bank payments (most popular in NL)
- **Credit/Debit Cards** - Visa, Mastercard, American Express
- **Bancontact** - Belgian bank payments
- **SEPA Direct Debit** - European bank transfers
- **Klarna** - Buy now, pay later

### Payment Flow

```
1. Customer adds products to cart
2. Customer fills shipping info on checkout page
3. Frontend calls POST /api/orders with cart + shipping
4. Backend creates order and Mollie payment
5. Customer is redirected to Mollie hosted checkout
6. Customer completes payment (iDEAL, card, etc.)
7. Mollie sends webhook to /api/webhooks/mollie
8. Backend updates order status
9. Customer is redirected to success/failure page
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order and payment |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders/:id/retry` | Retry failed payment |
| POST | `/api/webhooks/mollie` | Mollie webhook handler |
| GET | `/api/health` | Health check |

### Testing Payments

Mollie provides test mode with special test banks/cards:

1. Use a `test_` API key (not `live_`)
2. For iDEAL: Select "Test Bank" in the payment flow
3. Choose payment status to simulate (paid, failed, etc.)

### Going Live

1. Complete Mollie account verification
2. Replace `test_` API key with `live_` key in `.env`
3. Update `BACKEND_URL` to your production domain
4. Ensure HTTPS is enabled (required for webhooks)
5. Enable desired payment methods in Mollie dashboard

## Adding Product Images

1. Download product images from your suppliers
2. Rename according to the naming convention in `src/assets/IMAGES.md`
3. Place images in the `src/assets/` folder
4. Update the image paths in `product-grid.component.ts` if needed

### Required Images

- `logo.png` - Brand logo
- `hero-image.jpg` - Hero section image
- `bento-box-1.jpg` - Aohea Two-Compartment Bento
- `insulated-box.jpg` - Insulated Two-Compartment Box
- `3-compartment.jpg` - 3-Compartment Hot Lunch Box
- `leakproof-box.jpg` - Leak-Proof Work/School Box
- `water-bottle.jpg` - BPA-Free Custom Logo Bottle
- `baby-accessory.jpg` - Anti-Choke Food Grade Accessory

## Customization

### Updating Products

Edit the `products` array in `src/app/components/product-grid/product-grid.component.ts`:

```typescript
products: Product[] = [
  {
    id: 1,
    name: 'Product Name',
    category: 'lunch-boxes', // or 'accessories'
    insight: 'Why this product is great for kids...',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    image: '/assets/product-image.jpg'
  },
  // ... more products
];
```

### Updating Brand Colors

Edit `tailwind.config.js` to modify the color palette:

```javascript
colors: {
  'coco': {
    'charcoal': '#2D2D2D',
    'green': '#7B9E87',
    // ... more colors
  }
}
```

## Product Specifications

### Lunch Boxes

1. **Aohea Two-Compartment Bento**
   - Leakproof design
   - Portion control compartments
   - Easy-clean materials

2. **Insulated Two-Compartment Box**
   - Thermal insulation (6+ hours)
   - Hot & cold food safe
   - Vacuum sealed

3. **3-Compartment Hot Lunch Box**
   - Three separate sections
   - Heat retention technology
   - Variety-friendly design

4. **Leak-Proof Work/School Box**
   - Easy-open latches
   - 2-compartment versatility
   - Kid-friendly operation

### Accessories

5. **BPA-Free Custom Logo Bottle**
   - 100% BPA-free materials
   - Flip-top design
   - Spill-proof for backpacks

6. **Anti-Choke Food Grade Accessory**
   - Food-grade silicone
   - Anti-choke safety design
   - Infant safe (6+ months)

## License

© 2026 COCO. All rights reserved.
