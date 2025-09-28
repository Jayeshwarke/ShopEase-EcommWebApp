# 🚀 Local Development Setup

Follow these steps to run the e-commerce platform locally:

## 1. Environment Variables Setup

Create a `.env.local` file in the root directory with the following content:

```env
# Database (for local development)
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_db"

# JWT Secret (generate a random string for security)
JWT_SECRET="your-super-secret-jwt-key-for-local-development"

# Stripe (use test keys for local development)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Next.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-for-local"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 2. Database Setup (Choose one option)

### Option A: Use a Free Online Database (Recommended for quick setup)
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string and replace the DATABASE_URL in your .env.local

### Option B: Use a Local PostgreSQL Database
1. Install PostgreSQL on your machine
2. Create a database named `ecommerce_db`
3. Update the DATABASE_URL in your .env.local with your local credentials

### Option C: Use Railway (Free PostgreSQL)
1. Go to [railway.app](https://railway.app)
2. Create a new PostgreSQL database
3. Copy the connection string to your .env.local

## 3. Stripe Setup (Optional for local development)
1. Go to [stripe.com](https://stripe.com) and create a free account
2. Get your test keys from the dashboard
3. Add them to your .env.local file

## 4. Run the Application

```bash
# Install dependencies (if not already done)
npm install

# Generate Prisma client
npx prisma generate

# Push database schema (after setting up DATABASE_URL)
npx prisma db push

# Start the development server
npm run dev
```

## 5. Access the Application

Open your browser and go to: http://localhost:3000

## 🎯 What You'll See

- **Home Page**: Modern landing page with hero section
- **Products Page**: Browse and filter products
- **Authentication**: Login/Register functionality
- **Shopping Cart**: Add items and manage quantities
- **Admin Dashboard**: Product management interface
- **Checkout**: Stripe payment integration

## 🔧 Troubleshooting

### Database Connection Issues
- Make sure your DATABASE_URL is correct
- Ensure the database server is running
- Check firewall settings if using a local database

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Check that your .env.local file exists and has the required variables
- Try deleting node_modules and running `npm install` again

### Stripe Issues
- Use test keys for local development
- Test with card number: 4242 4242 4242 4242

## 🎉 Success!

Once everything is running, you'll have a fully functional e-commerce platform that showcases:
- Modern React/Next.js development
- TypeScript implementation
- Database integration
- Payment processing
- Responsive design
- Admin functionality

Perfect for your Upwork portfolio! 🚀
