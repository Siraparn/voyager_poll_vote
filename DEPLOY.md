# Deployment Guide - Online Voting Website

This guide covers multiple deployment options for your online voting website.

## Option 1: Vercel (Recommended)

Vercel is the easiest option as it's made by the Next.js team.

### Quick Deploy

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Configure (Optional)**
   - Environment variables: None needed
   - Build command: `npm run build` (auto-detected)
   - Output directory: `.next` (auto-detected)

### Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Access:** Your app will be live at `https://your-project.vercel.app`

---

## Option 2: Netlify

### Deploy via Git

1. **Push to GitHub** (see Option 1)

2. **Deploy on Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click "Add new site" > "Import an existing project"
   - Connect to GitHub
   - Select your repository

3. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Install command: `npm install`

### Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

---

## Option 3: Railway

Railway offers free hosting with a PostgreSQL database if you want to add backend later.

1. **Visit [railway.app](https://railway.app)**
2. Click "Start a New Project"
3. Select "Deploy from GitHub repo"
4. Connect your repository
5. Railway auto-detects Next.js
6. Click "Deploy"

**Access:** Your app will be live at `https://your-project.railway.app`

---

## Option 4: Render

1. **Push to GitHub** (see Option 1)

2. **Deploy on Render**
   - Visit [render.com](https://render.com)
   - Click "New +" > "Web Service"
   - Connect GitHub repository

3. **Configure**
   - Name: Your project name
   - Environment: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`

---

## Option 5: DigitalOcean App Platform

1. **Push to GitHub** (see Option 1)

2. **Create App**
   - Visit [cloud.digitalocean.com/apps](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect GitHub
   - Select repository

3. **Configure**
   - Type: Web Service
   - Run Command: `npm start`
   - Build Command: `npm run build`
   - HTTP Port: 3000

---

## Option 6: AWS Amplify

1. **Push to GitHub** (see Option 1)

2. **Deploy on AWS Amplify**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" > "Host web app"
   - Connect repository

3. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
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

---

## Option 7: Docker

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Build and Run

```bash
# Build
docker build -t voting-app .

# Run
docker run -p 3000:3000 voting-app
```

### Deploy to Docker Hub

```bash
docker tag voting-app your-username/voting-app
docker push your-username/voting-app
```

---

## Option 8: Self-Hosted (VPS)

For DigitalOcean, Linode, AWS EC2, etc.

### Setup

```bash
# SSH into your server
ssh user@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone your repository
git clone https://github.com/your-username/voting-app.git
cd voting-app

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start npm --name "voting-app" -- start

# Save PM2 configuration
pm2 save
pm2 startup
```

### Setup Nginx (Optional)

```nginx
server {
    listen 80;
    server_name your-domain.com;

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

### Enable HTTPS with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Environment Variables

This app doesn't require environment variables by default, but if you add features:

### Vercel/Netlify
Add in dashboard under Settings > Environment Variables

### Self-hosted
Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://api.yoursite.com
```

---

## Custom Domain

### Vercel
1. Go to Project Settings > Domains
2. Add your domain
3. Update DNS records as shown

### Netlify
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Update DNS records

### Others
1. Point A record to server IP
2. Add CNAME for www
3. Wait for DNS propagation (up to 48 hours)

---

## Performance Optimization

### Enable Caching

Add to `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  images: {
    unoptimized: true
  },
  compress: true,
  poweredByHeader: false,
};
```

### CDN Configuration

Most platforms (Vercel, Netlify) include CDN automatically.

For self-hosted, consider Cloudflare:
1. Add site to Cloudflare
2. Update nameservers
3. Enable caching rules

---

## Monitoring

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `src/app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Google Analytics
Add to `src/app/layout.tsx`:
```typescript
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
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

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Database Connection (if added later)
- Check environment variables
- Verify database URL
- Test connection locally first

---

## Scaling

### Horizontal Scaling
- Use load balancer (Vercel/Netlify handle this)
- Multiple server instances
- Database connection pooling

### Vertical Scaling
- Increase server resources
- Optimize images
- Enable caching

---

## Backup Strategy

### Data Export
Since data is in localStorage:
1. Add export functionality
2. Save to cloud storage
3. Regular backups

### Code Backup
- Push to GitHub regularly
- Use multiple remotes
- Tag releases

---

## Cost Comparison

| Platform | Free Tier | Paid Plans | Best For |
|----------|-----------|------------|----------|
| Vercel | 100GB bandwidth | $20/mo | Next.js apps |
| Netlify | 100GB bandwidth | $19/mo | Static sites |
| Railway | $5 credit | $0.000231/min | Prototypes |
| Render | 750 hours/mo | $7/mo | Simple apps |
| DigitalOcean | - | $5/mo | Control |
| AWS Amplify | 1000 build min | Pay-as-you-go | Enterprise |

---

## Recommended Workflow

1. **Development:** Local environment
2. **Staging:** Preview deployments (Vercel/Netlify)
3. **Production:** Main branch auto-deploy

---

## Security Checklist

- ✅ HTTPS enabled
- ✅ Environment variables secured
- ✅ Dependencies updated (`npm audit`)
- ✅ CORS configured if needed
- ✅ Rate limiting (if adding API)

---

## Next Steps After Deployment

1. Test all features in production
2. Share your poll app URL
3. Monitor performance
4. Collect user feedback
5. Plan feature additions

---

## Support

- **Vercel:** [vercel.com/support](https://vercel.com/support)
- **Netlify:** [netlify.com/support](https://netlify.com/support)
- **Next.js:** [nextjs.org/docs](https://nextjs.org/docs)

## Useful Commands

```bash
# Check build
npm run build

# Test production locally
npm run build && npm start

# Check for updates
npm outdated

# Update dependencies
npm update

# Security audit
npm audit

# Fix security issues
npm audit fix
```
