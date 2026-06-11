# MobileZone — Production-Ready Mobile Shop Website

A modern digital showroom and lead generation platform for a local mobile retail store. Built with Next.js 15, TypeScript, Tailwind CSS, Prisma, and SQLite.

---

## 🚀 Quick Setup

### Prerequisites
- Node.js 18+ and npm
- Git (optional)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
# Windows
copy .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="file:./dev.db"
SESSION_SECRET="your-very-long-random-secret-at-least-32-characters"
NEXT_PUBLIC_SHOP_NAME="Your Shop Name"
NEXT_PUBLIC_SHOP_ADDRESS="Your Shop Address"
NEXT_PUBLIC_SHOP_PHONE="+91 XXXXX XXXXX"
NEXT_PUBLIC_SHOP_EMAIL="your@email.com"
NEXT_PUBLIC_SHOP_WHATSAPP="91XXXXXXXXXX"   # Country code + number, no +
NEXT_PUBLIC_SHOP_HOURS="Mon-Sat: 10AM - 8PM"
```

### 3. Set Up Database

```bash
# Create database and push schema
npm run db:push

# Seed with sample data (products, offers, testimonials, admin user)
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Admin Panel

URL: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Default credentials:
- **Username:** `admin`
- **Password:** `admin123`

⚠️ Change the password after first login! (Update in `prisma/seed.ts` and re-seed, or update directly in DB via `npm run db:studio`)

---

## 📁 Project Structure

```
mobileshop/
├── app/
│   ├── page.tsx                    # Home page
│   ├── catalog/
│   │   ├── page.tsx                # Product listing
│   │   └── [slug]/page.tsx         # Product details
│   ├── compare/page.tsx            # Compare phones
│   ├── offers/page.tsx             # Offers page
│   ├── contact/page.tsx            # Contact page
│   ├── admin/
│   │   ├── login/page.tsx          # Admin login
│   │   ├── dashboard/page.tsx      # Admin dashboard
│   │   ├── products/page.tsx       # Manage products
│   │   ├── enquiries/page.tsx      # Manage enquiries
│   │   └── offers/page.tsx         # Manage offers
│   └── actions/
│       ├── enquiry.ts              # Enquiry server action
│       ├── contact.ts              # Contact server action
│       └── admin.ts                # Admin server actions
├── components/
│   ├── home/                       # Home page sections
│   ├── catalog/                    # Product card, filters
│   ├── enquiry/                    # Enquiry modal
│   ├── admin/                      # Admin UI components
│   ├── layout/                     # Navbar, Footer
│   ├── providers/                  # Theme provider
│   └── ui/                         # Reusable UI primitives
├── lib/
│   ├── prisma.ts                   # Prisma client singleton
│   ├── session.ts                  # Iron session config
│   ├── utils.ts                    # Helper functions
│   ├── validations.ts              # Zod schemas
│   └── constants.ts                # App constants
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── seed.ts                     # Seed script
└── middleware.ts                    # Auth middleware
```

---

## 🗄️ Database Models

| Model | Purpose |
|-------|---------|
| `Product` | Phone listings with specs, images, pricing |
| `Enquiry` | Customer enquiries (NEW → CONTACTED → CLOSED) |
| `Offer` | Promotional offers |
| `Contact` | Contact form submissions |
| `Admin` | Admin user accounts |
| `Testimonial` | Customer reviews |

---

## 📱 Features

### Customer Features
- **Home Page** — Hero, featured phones, latest arrivals, brands, offers, EMI info, testimonials, store info
- **Mobile Catalog** — Grid with search, brand/price filters, sorting
- **Product Details** — Image gallery, specs, EMI calculator, colors, WhatsApp enquiry
- **Compare** — Side-by-side spec comparison (up to 3 phones)
- **Offers Page** — All active promotional offers
- **Contact Page** — Contact form + store info
- **WhatsApp Integration** — All enquiries redirect to WhatsApp with pre-filled message

### Admin Features
- **Dashboard** — Stats overview + recent enquiries
- **Product Management** — Add/edit/delete products, mark featured/latest
- **Enquiry Management** — Track status (NEW → CONTACTED → CLOSED), click to WhatsApp
- **Offer Management** — Create/edit/toggle promotional offers

---

## 🌐 Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables in Vercel dashboard
4. **Important:** For SQLite on Vercel, use [Turso](https://turso.tech) (libsql) or switch to PostgreSQL for production. SQLite is perfect for local/self-hosted deployments.

### For self-hosted deployment (Recommended for local shops):
```bash
npm run build
npm start
```

Run with PM2 for production:
```bash
npm install -g pm2
pm2 start npm --name "mobileshop" -- start
pm2 save
```

---

## 🎨 Customization

### Change Shop Name/Details
Update `.env` file with your shop information.

### Update WhatsApp Number
Set `NEXT_PUBLIC_SHOP_WHATSAPP` in `.env` (format: country code + number, e.g., `919876543210`).

### Add Products
Use the Admin Panel at `/admin/products` to add, edit, or delete products.

### Add Offers
Use the Admin Panel at `/admin/offers`.

### Product Images
- Place images in `public/images/products/`
- Reference as `/images/products/your-image.jpg` in the admin panel
- Or use external image URLs (hosted on Cloudinary, etc.)

---

## 🛠️ Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push schema changes to database
npm run db:studio    # Open Prisma Studio (database UI)
npm run db:seed      # Seed sample data
```

---

## 📞 Support

This project was built for local retail mobile stores in Tier-2 Indian towns.
- WhatsApp: Integrated throughout
- No payment gateway (enquiry-only model)
- Works offline with local SQLite database
