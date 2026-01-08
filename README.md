# Indian Toners & Developers Ltd - Website

A modern, professional website for Indian Toners & Developers Ltd built with Next.js 14, Tailwind CSS, and Sanity CMS.

## 🚀 Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, and Tailwind CSS
- **Content Management**: Sanity CMS for easy content updates
- **Responsive Design**: Mobile-first, fully responsive design
- **SEO Optimized**: Built-in SEO features with Next.js metadata API
- **Performance**: Optimized for speed with Next.js Image optimization
- **Animations**: Smooth animations using Framer Motion

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.x or higher
- npm or yarn package manager
- Git

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd toner-site

# Install dependencies
npm install
```

### 2. Set Up Sanity CMS

#### Create a Sanity Account and Project

1. Visit [sanity.io](https://www.sanity.io/) and create a free account
2. Install Sanity CLI globally:
```bash
npm install -g @sanity/cli
```

3. Initialize Sanity in the project:
```bash
npx sanity init
```

4. Follow the prompts:
   - Choose "Yes" to create a new project
   - Select "Indian Toners CMS" as the project name
   - Choose "Production" as the dataset
   - Select your project path (use the current directory)

5. After initialization, note your Project ID and Dataset name

#### Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your Sanity credentials:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id-here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your-sanity-token-here
```

To get your API token:
- Go to [manage.sanity.io](https://manage.sanity.io)
- Select your project
- Go to "API" → "Tokens"
- Create a new token with "Editor" permissions

### 3. Deploy Sanity Studio

The Sanity Studio is your content management interface. Deploy it to manage your content:

```bash
# Install Sanity Studio dependencies
npm install -D sanity @sanity/vision

# Deploy the studio (optional - for hosted version)
npx sanity deploy
```

Alternatively, you can run the studio locally alongside your Next.js app (see Development section).

### 4. Add Initial Content

1. Start your Sanity Studio locally:
```bash
npx sanity dev
```

2. Open [http://localhost:3333](http://localhost:3333) in your browser
3. Add your content:
   - Products (laser toner, copier toner, etc.)
   - Pages (about, investor relations, R&D content)
   - News & Announcements

## 🏃‍♂️ Development

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Run Sanity Studio Locally

In a separate terminal:

```bash
npx sanity dev
```

Access the studio at [http://localhost:3333](http://localhost:3333)

### Project Structure

```
toner-site/
├── app/                    # Next.js App Router pages
│   ├── about/             # About pages
│   ├── contact/           # Contact page
│   ├── products/          # Products page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Site header
│   └── Footer.tsx         # Site footer
├── lib/                   # Utility functions
│   └── sanity.ts          # Sanity client config
├── sanity/                # Sanity CMS configuration
│   └── schemas/           # Content schemas
│       ├── product.ts     # Product schema
│       ├── page.ts        # Page schema
│       ├── news.ts        # News schema
│       └── index.ts       # Schema exports
├── public/                # Static assets
├── sanity.config.ts       # Sanity Studio config
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies
```

## 📦 Content Management

### Products

Add products in Sanity Studio with the following fields:
- Title
- Category (Laser, Copier, Color, Wide Format)
- Compatible Brands
- Model Numbers
- Description
- Specifications
- Product Image
- Featured (checkbox)

### Pages

Create content pages for:
- About sections
- Investor Relations
- R&D content
- General information pages

### News & Announcements

Add company news with:
- Title
- Published Date
- Category
- Content
- Featured Image
- Optional PDF attachment
- Optional external link

## 🎨 Customization

### Styling

Edit `tailwind.config.js` to customize colors, fonts, and design tokens:

```javascript
colors: {
  primary: { /* Your brand colors */ },
  accent: { /* Accent colors */ },
}
```

### Fonts

The site uses:
- Inter for body text
- Space Grotesk for headings
- JetBrains Mono for code

Update fonts in `app/layout.tsx` if needed.

### Components

Key components to customize:
- `components/Header.tsx` - Navigation and branding
- `components/Footer.tsx` - Footer content and links
- `app/page.tsx` - Homepage layout and content

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `SANITY_API_TOKEN`
5. Deploy!

### Build for Production

```bash
npm run build
npm start
```

### Deploy Sanity Studio

```bash
npx sanity deploy
```

Choose a unique studio hostname (e.g., `indian-toners-studio`)

## 📱 Pages Included

- **Home** (`/`) - Hero, products overview, company intro, features
- **Products** (`/products`) - Detailed product categories and specifications
- **About** (`/about`) - Company profile, milestones, certifications
- **Contact** (`/contact`) - Contact form, office locations, WhatsApp
- **Investor Relations** - (To be created with Sanity content)
- **R&D** - (To be created with Sanity content)

## 🔧 Additional Configuration Needed

### Email Form Submission

The contact form currently logs to console. To enable email submission:

1. Set up a form handling service:
   - [Formspree](https://formspree.io/)
   - [SendGrid](https://sendgrid.com/)
   - [Email.js](https://www.emailjs.com/)

2. Update the `handleSubmit` function in `app/contact/page.tsx`

### Maps Integration

To add Google Maps to the contact page:

1. Get a Google Maps API key
2. Add to `.env.local`:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-api-key
```
3. Update the map section in `app/contact/page.tsx`

### Analytics

Add Google Analytics:

1. Get your GA4 Measurement ID
2. Add to `.env.local`:
```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```
3. Add the Analytics script to `app/layout.tsx`

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 📚 Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Sanity CMS** - Headless CMS
- **Framer Motion** - Animations
- **React** - UI library

## 🤝 Support

For questions or issues:
- Email: info@indiantoners.com
- Phone: +91-11-45017000

## 📄 License

Copyright © 2024 Indian Toners & Developers Ltd. All rights reserved.

---

## 🎯 Next Steps

1. **Add Content**: Populate Sanity with your products, pages, and news
2. **Customize Design**: Adjust colors, fonts, and layouts to match your brand
3. **Configure Integrations**: Set up email, maps, and analytics
4. **Test Thoroughly**: Check all pages on mobile and desktop
5. **Deploy**: Push to production on Vercel or your preferred platform
6. **SEO**: Add meta descriptions and optimize for search engines
7. **Monitor**: Set up analytics and monitoring tools

## 🔥 Pro Tips

- Use Sanity's image CDN for optimized images
- Enable Incremental Static Regeneration (ISR) for better performance
- Set up a staging environment for testing
- Use Vercel's preview deployments for review
- Keep your dependencies updated
- Monitor Core Web Vitals
- Implement proper error boundaries
- Add loading states for better UX

Happy building! 🚀
