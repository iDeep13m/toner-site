# 🚀 Deployment Guide

This guide covers deploying your Indian Toners website to production.

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Built by Next.js creators
- Zero configuration
- Free tier available
- Automatic HTTPS
- Global CDN
- Preview deployments

**Steps:**

1. **Prepare Your Code**
```bash
# Ensure everything works locally
npm run build
npm start
```

2. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/indian-toners.git
git push -u origin main
```

3. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub account
   - Select your repository
   - Configure project:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: `npm run build`
     - Output Directory: (leave default)

4. **Add Environment Variables**

In Vercel dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SANITY_PROJECT_ID = your-project-id
NEXT_PUBLIC_SANITY_DATASET = production
SANITY_API_TOKEN = your-token-here
```

5. **Deploy!**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live! 🎉

**Custom Domain:**
1. Go to Vercel → Settings → Domains
2. Add your domain (e.g., indiantoners.com)
3. Update DNS records as shown
4. Wait for SSL certificate (automatic)

---

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import existing project"
4. Connect GitHub
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables (same as Vercel)
7. Deploy

---

### Option 3: AWS Amplify

1. Push code to GitHub
2. Go to AWS Amplify Console
3. Connect repository
4. Configure build settings:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```
5. Add environment variables
6. Deploy

---

### Option 4: DigitalOcean App Platform

1. Push code to GitHub
2. Go to DigitalOcean App Platform
3. Create new app
4. Connect repository
5. Configure:
   - Type: Web Service
   - Build Command: `npm run build`
   - Run Command: `npm start`
6. Add environment variables
7. Deploy

---

### Option 5: Self-Hosted (VPS)

**Requirements:**
- Linux server (Ubuntu 20.04+)
- Node.js 18+
- Nginx
- Domain name
- SSL certificate (Let's Encrypt)

**Steps:**

1. **Set Up Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y
```

2. **Deploy Application**
```bash
# Clone repository
git clone https://github.com/your-username/indian-toners.git
cd indian-toners

# Install dependencies
npm install

# Create .env.local
nano .env.local
# Add your environment variables

# Build application
npm run build

# Start with PM2
pm2 start npm --name "indian-toners" -- start
pm2 save
pm2 startup
```

3. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/indian-toners
```

Add configuration:
```nginx
server {
    listen 80;
    server_name indiantoners.com www.indiantoners.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/indian-toners /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. **Set Up SSL**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d indiantoners.com -d www.indiantoners.com
```

---

## Deploy Sanity Studio

### Option 1: Sanity Hosted Studio (Recommended)

```bash
npx sanity deploy
```

Choose a studio hostname (e.g., `indian-toners-studio`)

Access at: `https://indian-toners-studio.sanity.studio`

### Option 2: Self-Host Studio

Include studio in your Next.js app:

1. Create `app/studio/[[...index]]/page.tsx`:
```typescript
'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
```

2. Update `next.config.js`:
```javascript
module.exports = {
  // ... other config
  transpilePackages: ['next-sanity', '@sanity/vision'],
}
```

3. Access studio at: `https://yoursite.com/studio`

---

## Post-Deployment Checklist

### Essential

- [ ] Website loads at production URL
- [ ] All pages accessible
- [ ] Images loading correctly
- [ ] Forms submitting (if configured)
- [ ] Mobile responsive
- [ ] Sanity Studio accessible
- [ ] Content updates work
- [ ] SSL certificate active (HTTPS)

### SEO & Performance

- [ ] Add Google Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Business Profile
- [ ] Configure meta descriptions
- [ ] Test page speed (PageSpeed Insights)
- [ ] Set up monitoring (Uptime Robot)

### Security

- [ ] Environment variables not exposed
- [ ] API tokens secured
- [ ] CORS configured properly
- [ ] Rate limiting (if needed)
- [ ] Security headers configured

---

## Monitoring & Maintenance

### Set Up Monitoring

**Vercel Analytics** (if using Vercel):
- Automatically enabled
- View in Vercel dashboard

**Google Analytics:**
1. Create GA4 property
2. Get Measurement ID
3. Add to environment variables
4. Include in `app/layout.tsx`

**Uptime Monitoring:**
- [UptimeRobot](https://uptimerobot.com) (Free)
- [Pingdom](https://pingdom.com)
- [StatusCake](https://statuscake.com)

### Regular Maintenance

**Weekly:**
- [ ] Check website functionality
- [ ] Review analytics
- [ ] Monitor uptime

**Monthly:**
- [ ] Update dependencies: `npm update`
- [ ] Review and update content
- [ ] Check for security updates
- [ ] Backup database (Sanity)
- [ ] Review performance metrics

**Quarterly:**
- [ ] Major dependency updates
- [ ] SEO audit
- [ ] Performance optimization
- [ ] Content strategy review

---

## Rollback Strategy

If something goes wrong:

**Vercel:**
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

**Git:**
```bash
git revert HEAD
git push
```

**PM2 (Self-hosted):**
```bash
git checkout previous-commit-hash
npm install
npm run build
pm2 restart indian-toners
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Check variable names (must start with NEXT_PUBLIC_ for client-side)
- Restart deployment
- Check for typos
- Verify in deployment logs

### Sanity Connection Issues

- Verify Project ID in environment variables
- Check API token permissions
- Ensure CORS configured in Sanity dashboard

### Performance Issues

- Enable caching
- Optimize images
- Use CDN
- Enable compression
- Monitor with Lighthouse

---

## Support Resources

- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Sanity Support**: [sanity.io/help](https://www.sanity.io/help)

---

## Cost Estimate

**Free Tier (Recommended for Start):**
- Vercel: Free (Hobby plan)
- Sanity: Free (up to 3 users)
- Total: $0/month

**Production Scale:**
- Vercel Pro: $20/month
- Sanity Growth: $99/month
- Custom Domain: $10-15/year
- Total: ~$120/month + domain

**Enterprise:**
- Custom pricing
- Contact providers directly

---

🎉 **Congratulations!** Your site is now deployed and ready for the world!

For ongoing support, refer to the README.md and technical documentation.
