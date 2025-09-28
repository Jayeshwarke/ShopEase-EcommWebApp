# 🚀 Deployment Guide

This guide will help you deploy your e-commerce platform to production.

## 📋 Prerequisites

Before deploying, make sure you have:
- [ ] GitHub account
- [ ] Vercel account (free tier available)
- [ ] PostgreSQL database (Supabase, Railway, or Neon recommended)
- [ ] Stripe account for payments

## 🗄️ Database Setup

### Option 1: Supabase (Recommended)
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI)
5. Replace `[YOUR-PASSWORD]` with your database password

### Option 2: Railway
1. Go to [railway.app](https://railway.app) and sign up
2. Create a new PostgreSQL database
3. Copy the connection string from the database dashboard

### Option 3: Neon
1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new database
3. Copy the connection string

## 🔧 Environment Variables

Create the following environment variables in Vercel:

```env
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# JWT Secret (generate a random string)
JWT_SECRET="your-super-secret-jwt-key-here"

# Stripe Keys
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# App URLs
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
```

## 🚀 Deploy to Vercel

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: E-commerce platform"
git branch -M main
git remote add origin https://github.com/yourusername/ecommerce-platform.git
git push -u origin main
```

### Step 2: Deploy with Vercel
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Add your environment variables in the Vercel dashboard
6. Click "Deploy"

### Step 3: Configure Database
1. Run the database migration:
```bash
npx prisma db push
```

## 🔐 Stripe Setup

### Test Mode
1. Go to [stripe.com](https://stripe.com) and create an account
2. Get your test keys from the dashboard
3. Use test cards: `4242 4242 4242 4242`

### Production Mode
1. Complete Stripe account verification
2. Get your live keys
3. Update environment variables with live keys

## 📊 Database Migration

After deployment, run the database schema:

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Optional: Seed with sample data
npx prisma db seed
```

## 🎯 Post-Deployment Checklist

- [ ] Database connection working
- [ ] User registration/login working
- [ ] Product catalog loading
- [ ] Shopping cart functionality
- [ ] Stripe payments processing
- [ ] Admin dashboard accessible
- [ ] All pages responsive on mobile

## 🔧 Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Update environment variables with new domain

## 📈 Monitoring

### Vercel Analytics
- Built-in analytics available in Vercel dashboard
- Monitor performance and usage

### Error Tracking
- Consider adding Sentry for error tracking
- Monitor database performance

## 🚨 Troubleshooting

### Common Issues

**Database Connection Error:**
- Check DATABASE_URL format
- Ensure database is accessible from Vercel
- Check firewall settings

**Stripe Payment Issues:**
- Verify Stripe keys are correct
- Check webhook endpoints
- Test with Stripe test cards first

**Build Failures:**
- Check environment variables
- Review build logs in Vercel dashboard
- Ensure all dependencies are in package.json

## 🔄 Updates and Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Deploy updates
git add .
git commit -m "Update dependencies"
git push origin main
```

### Database Backups
- Set up automated backups with your database provider
- Export data regularly for safety

## 📞 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Review environment variables
3. Test locally with production environment variables
4. Check Stripe dashboard for payment issues

---

**🎉 Congratulations!** Your e-commerce platform is now live and ready to showcase your Upwork portfolio skills!
