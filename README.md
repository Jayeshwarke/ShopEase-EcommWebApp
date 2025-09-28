# 🛒 Modern E-commerce Platform

A full-stack e-commerce platform built with modern technologies, perfect for showcasing development skills on Upwork.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM** - Database toolkit
- **PostgreSQL** - Robust relational database
- **JWT** - Authentication & authorization

### Payment & Services
- **Stripe** - Payment processing
- **bcryptjs** - Password hashing

## ✨ Features

- 🔐 **User Authentication** - Secure login/register with JWT
- 🛍️ **Product Catalog** - Browse and search products
- 🛒 **Shopping Cart** - Add/remove items with persistence
- 💳 **Payment Processing** - Stripe integration for secure payments
- 👤 **User Dashboard** - Order history and account management
- 🎨 **Admin Panel** - Product and order management
- 📱 **Responsive Design** - Mobile-first approach
- ⚡ **Performance** - Optimized with Next.js 14 features

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your values:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_db"
   JWT_SECRET="your-super-secret-jwt-key"
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   ```

4. **Set up the database**
   ```bash
   npx prisma generate --schema=../prisma/schema.prisma
   npx prisma db push --schema=../prisma/schema.prisma
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ecommerce-platform/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/                   # Next.js 14 App Router
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── products/          # Product pages
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Payment flow
│   │   └── admin/             # Admin dashboard
│   ├── components/            # React components
│   ├── lib/                   # Utility functions
│   └── types/                 # TypeScript type definitions
└── ...                        # Configuration files
```

## 🎯 Key Features for Upwork Portfolio

### 1. **Modern Tech Stack**
- Demonstrates knowledge of latest React/Next.js features
- TypeScript for type safety and better development experience
- Modern CSS with Tailwind for rapid styling

### 2. **Full-Stack Development**
- Complete CRUD operations for products, users, and orders
- API route implementation with proper error handling
- Database design with relationships and constraints

### 3. **Production-Ready Features**
- Authentication and authorization
- Payment integration with Stripe
- Responsive design for all devices
- SEO optimization with Next.js metadata

### 4. **Code Quality**
- TypeScript for type safety
- ESLint for code quality
- Prisma for type-safe database operations
- Proper error handling and validation

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Database
- **Production**: Use services like Supabase, Railway, or Neon
- **Development**: Local PostgreSQL instance

## 📊 Database Schema

The application uses the following main entities:
- **Users** - Customer and admin accounts
- **Products** - Product catalog with categories
- **Orders** - Order management and tracking
- **Cart Items** - Shopping cart functionality

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler
- `npx prisma generate` - Generate Prisma client
- `npx prisma db push` - Push schema to database
- `npx prisma studio` - Open Prisma Studio

## 🤝 Contributing

This is a portfolio project showcasing modern web development skills. Feel free to fork and customize for your own portfolio needs.

## 📝 License

MIT License - feel free to use this project for your portfolio and learning purposes.

---

**Perfect for Upwork Portfolio** - This project demonstrates proficiency in:
- React/Next.js development
- TypeScript implementation
- Database design and management
- Payment integration
- Modern UI/UX design
- Full-stack development practices
