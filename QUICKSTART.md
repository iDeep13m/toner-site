# 🚀 Quick Start Guide

Get your Indian Toners website up and running in 10 minutes!

## Prerequisites Check ✅

Make sure you have:
- [ ] Node.js 18+ installed ([Download here](https://nodejs.org/))
- [ ] A Sanity account ([Sign up free](https://www.sanity.io/))
- [ ] A code editor (VS Code recommended)
- [ ] Terminal/Command Prompt access

## Step-by-Step Setup

### 1. Install Dependencies (2 minutes)

```bash
cd toner-site
npm install
```

Wait for all packages to install. This may take a few minutes.

### 2. Set Up Sanity CMS (3 minutes)

**Create a Sanity Project:**

```bash
npx sanity init
```

When prompted:
- ✅ "Create new project" → Yes
- 📝 Project name → "Indian Toners CMS"
- 📊 Dataset → "production"
- 📁 Use current directory → Yes

**Note your Project ID** - you'll need it in the next step!

### 3. Configure Environment Variables (1 minute)

```bash
cp .env.local.example .env.local
```

Open `.env.local` in your editor and update:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz  # Your project ID from step 2
NEXT_PUBLIC_SANITY_DATASET=production
```

To get an API token (optional for now):
1. Go to https://manage.sanity.io
2. Select your project
3. Click "API" → "Tokens"
4. Create token with "Editor" role
5. Add to `.env.local`

### 4. Start Development Servers (2 minutes)

**Terminal 1 - Next.js Site:**
```bash
npm run dev
```

**Terminal 2 - Sanity Studio (optional):**
```bash
npx sanity dev
```

### 5. View Your Site! (1 minute)

- 🌐 **Website**: http://localhost:3000
- 📝 **Sanity Studio**: http://localhost:3333

## 🎉 Success!

Your site is now running! You should see:
- ✅ Homepage with hero section
- ✅ Navigation menu
- ✅ Products, About, and Contact pages
- ✅ Footer with company info

## Next Steps

### Add Your Content (10-15 minutes)

1. Open Sanity Studio at http://localhost:3333
2. Start adding:
   - **Products**: Your toner products
   - **News**: Company announcements
   - **Pages**: Additional content pages

### Customize Design (Optional)

Edit these files to match your brand:
- `tailwind.config.js` - Colors and fonts
- `components/Header.tsx` - Logo and navigation
- `components/Footer.tsx` - Footer content

### Deploy to Production

When ready to go live:

**Deploy Website (Vercel - Free):**
1. Push code to GitHub
2. Visit vercel.com and import repository
3. Add environment variables
4. Deploy!

**Deploy Sanity Studio:**
```bash
npx sanity deploy
```

## 🆘 Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
- Next.js: Try `npm run dev -- -p 3001`
- Sanity: Try `npx sanity dev --port 3334`

### Sanity connection issues
- Check `.env.local` has correct project ID
- Verify internet connection
- Restart dev server

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 💡 Quick Tips

1. **Save Often**: Changes auto-reload in development
2. **Use TypeScript**: It catches errors before runtime
3. **Mobile First**: Always check mobile view
4. **Test Sanity**: Add sample content to see it live
5. **Git Commits**: Commit changes frequently

## 🎯 What You Have

✅ Modern, responsive website
✅ Content management system
✅ Contact form (needs email integration)
✅ Product catalog structure
✅ News/blog system
✅ SEO optimization
✅ Performance optimized
✅ Mobile-friendly design

## Need Help?

- 📖 Check the full README.md
- 🐛 GitHub Issues (if using Git)
- 📧 Contact: info@indiantoners.com

---

**Happy Building!** 🚀

Your website is ready to be customized and filled with your content.
