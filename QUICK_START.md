# 🚀 Quick Start - Push to GitHub & Deploy

## ✅ What's Done

- ✅ Phone number updated to: **+91 95357 60145**
- ✅ Email configured: **info@ezypath.in** & **support@ezypath.in**
- ✅ Git repository initialized
- ✅ All files committed
- ✅ Remote added: https://github.com/Atifalin/Ezyhome.git
- ✅ Vercel configuration ready

## 📤 Push to GitHub

Run this command to push your code:

```bash
git push -u origin main
```

## 🌐 Deploy to Vercel

### Method 1: Automatic (Recommended)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select `Atifalin/Ezyhome` repository
5. Click "Deploy" (Vercel auto-detects Vite)
6. Wait 2-3 minutes for deployment

### Method 2: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

## 🔗 Configure Custom Domain

After deployment:

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add domain: `home.ezypath.in`
3. Add DNS record at your domain provider:
   - Type: `CNAME`
   - Name: `home`
   - Value: `cname.vercel-dns.com`

## 📱 Updated Contact Info

- **Phone**: +91 95357 60145
- **Email**: info@ezypath.in, support@ezypath.in
- **WhatsApp**: +91 95357 60145
- **Domain**: home.ezypath.in

## 🎯 What Happens Next

1. Push to GitHub ✓
2. Vercel auto-deploys from main branch
3. You get a URL like: `ezyhome.vercel.app`
4. Configure custom domain: `home.ezypath.in`
5. Website goes live! 🎉

## 🔄 Future Updates

To update the website:

```bash
# Make your changes
git add .
git commit -m "Your update message"
git push origin main
```

Vercel will automatically redeploy!

## 📞 Need Help?

Check `DEPLOYMENT.md` for detailed instructions.
