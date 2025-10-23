# Deployment Guide - EzyPath Home Systems

## 🚀 Deploy to Vercel

### Step 1: Push to GitHub

The repository is already initialized and ready to push:

```bash
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository: `Atifalin/Ezyhome`
4. Vercel will auto-detect the Vite framework
5. Click "Deploy"

### Step 3: Configure Custom Domain

1. After deployment, go to your project settings
2. Navigate to "Domains"
3. Add your custom domain: `home.ezypath.in`
4. Follow Vercel's DNS configuration instructions

#### DNS Configuration for home.ezypath.in

Add these DNS records to your domain provider:

**Option A: Using CNAME (Recommended)**
```
Type: CNAME
Name: home
Value: cname.vercel-dns.com
```

**Option B: Using A Record**
```
Type: A
Name: home
Value: 76.76.21.21
```

### Step 4: Environment Variables (Optional)

If you need to add environment variables:
1. Go to Project Settings → Environment Variables
2. Add any required variables (e.g., analytics IDs)

## 📋 Build Settings (Auto-configured)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

## ✅ Post-Deployment Checklist

- [ ] Website loads at home.ezypath.in
- [ ] All sections are visible and functional
- [ ] WhatsApp button works with correct number (+91 95357 60145)
- [ ] Contact form is functional
- [ ] Mobile responsiveness is working
- [ ] All animations are smooth
- [ ] SEO meta tags are correct

## 🔧 Custom Configuration

The `vercel.json` file is already configured for:
- Single Page Application routing
- Optimal build settings
- Framework detection

## 📱 Testing

After deployment, test:
1. Desktop view (Chrome, Firefox, Safari)
2. Mobile view (iOS, Android)
3. Tablet view
4. All CTAs and links
5. WhatsApp integration
6. Contact form submission

## 🆘 Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Verify Node.js version compatibility

### Domain Not Working
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Check domain registrar settings

### 404 Errors
- Ensure vercel.json rewrites are configured
- Check output directory is set to "dist"

## 📞 Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- GitHub Issues: https://github.com/Atifalin/Ezyhome/issues

For website content updates:
- Email: info@ezypath.in
- Phone: +91 95357 60145
