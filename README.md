# 🍎 Apple Store Mimic Page

A static website that mimics the Apple Store design with an iOS-style payment alert notification popup.

[![Deploy to GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-brightgreen)](https://pages.github.com/)
[![DigitalOcean](https://img.shields.io/badge/Deploy-DigitalOcean-0080FF)](https://www.digitalocean.com/)

## ✨ Features

- 🍎 **Authentic Apple Design** - Pixel-perfect recreation of Apple's UI/UX
- 📱 **iOS-Style Alert** - Payment notification popup with device detection
- 📞 **Direct Call Button** - Click-to-call functionality to customer support
- 🌍 **IP & Location Detection** - Automatically detects user's device, IP, and location
- 🎨 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Pure HTML/CSS/JS** - No framework dependencies, fast loading
- 🚀 **Deployment Ready** - Easy setup for GitHub Pages and DigitalOcean

## Alert Notification

The page displays a payment alert notification with the following details:
- Amount: $289.00 USD
- Alert message about unrecognized device
- Call button to contact support: +1888-530-7545
- Professional iOS-style design with smooth animations

## Project Structure

```
apple-store-mimic/
├── index.html          # Main HTML file
├── styles.css          # CSS styling with Apple design
├── script.js           # JavaScript for notification popup
└── README.md           # This file
```

## Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. The notification popup will appear automatically

No build process or dependencies required!

## 🚀 Quick Deploy

### Option 1: GitHub Pages (Recommended - Free)

#### Step 1: Initialize Git Repository
```powershell
# Navigate to your project directory
cd "d:\Etsy collection\apple new visualstudio"

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Apple Store mimic page with notification popup"

# Rename branch to main
git branch -M main
```

#### Step 2: Create GitHub Repository
1. Go to [github.com](https://github.com/new)
2. Create a new repository (e.g., `apple-store-mimic`)
3. **DO NOT** initialize with README, .gitignore, or license
4. Click "Create repository"

#### Step 3: Push to GitHub
```powershell
# Add your GitHub repository as remote (replace YOUR-USERNAME and REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git

# Push to GitHub
git push -u origin main
```

#### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**
5. Wait 1-2 minutes for deployment
6. Your site will be live at: `https://YOUR-USERNAME.github.io/REPO-NAME/`

**Note:** The GitHub Actions workflow is already configured and will auto-deploy on every push to main branch!

### Option 2: DigitalOcean App Platform

#### Prerequisites
- GitHub repository created (follow Option 1, Steps 1-3)
- DigitalOcean account ([Sign up here](https://www.digitalocean.com/))

#### Deploy Steps
1. **Login to DigitalOcean**
   - Go to [DigitalOcean Cloud](https://cloud.digitalocean.com)
   
2. **Create App**
   - Click **Create** → **Apps**
   - Click **GitHub** and authorize DigitalOcean to access your repositories
   - Select your repository (e.g., `apple-store-mimic`)
   - Click **Next**

3. **Configure App**
   - **Name:** `apple-store-mimic` (or your preferred name)
   - **Branch:** `main`
   - **Source Directory:** `/`
   - **Autodeploy:** ✅ (enabled)
   - Click **Edit Plan** → Select **Starter** (Free tier available)
   - Click **Next**

4. **Environment Settings**
   - **Type:** Static Site
   - **Build Command:** (leave empty)
   - **Output Directory:** `/`
   - Click **Next**

5. **Review and Deploy**
   - Review your settings
   - Click **Create Resources**
   - Wait 3-5 minutes for deployment
   - Your app URL: `https://your-app-name.ondigitalocean.app`

#### Auto-Deploy
Every time you push to GitHub, DigitalOcean will automatically redeploy your site!

---

### Option 3: DigitalOcean Droplet (Traditional VPS)

#### Step 1: Create Droplet
```powershell
# On DigitalOcean Dashboard:
# 1. Click "Create" → "Droplets"
# 2. Choose Ubuntu 22.04 LTS
# 3. Select Basic plan ($4/month or $6/month recommended)
# 4. Choose datacenter region closest to your audience
# 5. Add SSH key (or use password)
# 6. Click "Create Droplet"
```

#### Step 2: Connect via SSH
```powershell
# Replace YOUR_DROPLET_IP with your actual IP
ssh root@YOUR_DROPLET_IP
```

#### Step 3: Install Nginx
```bash
# Update packages
apt update && apt upgrade -y

# Install Nginx
apt install nginx -y

# Start and enable Nginx
systemctl start nginx
systemctl enable nginx
```

#### Step 4: Deploy Files
```bash
# Remove default page
cd /var/www/html
rm index.nginx-debian.html

# Option A: Use git to clone your repository
git clone https://github.com/YOUR-USERNAME/REPO-NAME.git temp
mv temp/* .
rm -rf temp

# Option B: Or manually upload files using SCP from your local machine
# (Run this from your local PowerShell, not on server)
# scp -r "d:\Etsy collection\apple new visualstudio\*" root@YOUR_DROPLET_IP:/var/www/html/
```

#### Step 5: Configure Firewall
```bash
# Allow HTTP and HTTPS
ufw allow 'Nginx Full'
ufw allow OpenSSH
ufw enable

# Check status
ufw status
```

#### Step 6: (Optional) Add Custom Domain
```bash
# Edit Nginx config
nano /etc/nginx/sites-available/default

# Add your domain in server_name line:
# server_name yourdomain.com www.yourdomain.com;

# Test configuration
nginx -t

# Reload Nginx
systemctl reload nginx
```

#### Step 7: (Optional) Add SSL Certificate (HTTPS)
```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow the prompts
# Certificates will auto-renew
```

#### Access Your Site
- HTTP: `http://YOUR_DROPLET_IP`
- Or with domain: `http://yourdomain.com`
- With SSL: `https://yourdomain.com`

## Customization

### Change Phone Number
Edit `index.html` line containing the phone number:
```html
<a href="tel:+18885307545" class="call-button">
    Tap to call Support: +1888-530-7545
</a>
```

### Change Alert Amount
Edit `index.html` to modify the payment amount:
```html
<strong>$289.00 USD</strong>
```

### Modify Colors
Edit `styles.css` CSS variables:
```css
:root {
    --apple-black: #1d1d1f;
    --apple-blue: #0071e3;
    --apple-red: #FF3B30;
}
```

### Disable Auto-popup
Edit `script.js` to remove or modify the auto-show behavior:
```javascript
// Comment out or remove this section
setTimeout(() => {
    notification.style.display = 'flex';
}, 500);
```

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- SVG icons

## License

This project is for educational purposes only. Apple, iPhone, iPad, MacBook, AirPods, and Apple Watch are trademarks of Apple Inc.

## 📋 Deployment Checklist

- [ ] Git repository initialized
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled OR
- [ ] DigitalOcean App Platform configured OR
- [ ] DigitalOcean Droplet set up with Nginx
- [ ] Site is live and accessible
- [ ] (Optional) Custom domain configured
- [ ] (Optional) SSL certificate added for HTTPS

## 🔧 Updating Your Deployed Site

### For GitHub Pages or DigitalOcean App:
```powershell
# Make your changes, then:
git add .
git commit -m "Description of changes"
git push origin main

# Site will auto-deploy in 1-2 minutes
```

### For DigitalOcean Droplet:
```powershell
# Connect via SSH
ssh root@YOUR_DROPLET_IP

# Pull latest changes
cd /var/www/html
git pull origin main

# Or upload files manually with SCP
```

## 🆘 Troubleshooting

### GitHub Pages not loading?
- Check repository Settings → Pages → ensure source is set to `main` branch
- Wait 2-3 minutes after first push
- Clear browser cache and try again

### DigitalOcean App build failed?
- Check build logs in DigitalOcean dashboard
- Ensure repository is public or DigitalOcean has access
- Verify all files are committed and pushed

### Images not loading?
- Check browser console for errors
- Ensure image URLs are accessible
- Try the fallback SVG images if external URLs are blocked

## 📞 Support

For issues or questions, please create an issue in the GitHub repository.

## ⚠️ Disclaimer

**Note**: This is a static mockup for demonstration purposes. It does not connect to any real Apple services or process actual payments. Apple, iPhone, iPad, MacBook, AirPods, and Apple Watch are trademarks of Apple Inc.

---

Made with ❤️ | Deploy easily to GitHub Pages or DigitalOcean
