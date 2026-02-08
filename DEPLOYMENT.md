# Deployment Guide - AV PLAST CONFORT

Complete deployment guide for the AV PLAST CONFORT website.

## 🚀 Quick Deployment Options (All Free!)

## Option 1: Netlify (Recommended - Fastest & Easiest)

### Deploy in 2 Minutes:

1. **Go to [netlify.com](https://www.netlify.com)** and sign up (free)
2. **Drag & Drop Method:**
   - Click "Add new site" → "Deploy manually"
   - Drag your entire project folder into the browser
   - Done! Your site is live instantly

3. **Git Integration (Recommended):**
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Build settings:
     - **Build command**: (leave empty)
     - **Publish directory**: `/` (root)
   - Click "Deploy site"

**Your site URL:** `https://[random-name].netlify.app`

**Benefits:**
- ✅ Instant deployment (no queues!)
- ✅ Automatic HTTPS
- ✅ Custom domain support
- ✅ Continuous deployment from Git
- ✅ Free SSL certificate
- ✅ Fast CDN

---

## Option 2: Vercel (Great for Performance)

### Deploy in 2 Minutes:

1. **Go to [vercel.com](https://vercel.com)** and sign up (free)
2. **Import your GitHub repository:**
   - Click "Add New Project"
   - Import your GitHub repo
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: (leave empty)
   - Output Directory: `./`
   - Click "Deploy"

**Your site URL:** `https://[project-name].vercel.app`

**Benefits:**
- ✅ Very fast deployment
- ✅ Excellent performance
- ✅ Automatic HTTPS
- ✅ Custom domains
- ✅ Edge network (global CDN)

---

## Option 3: Cloudflare Pages (Free & Fast)

### Deploy in 3 Minutes:

1. **Go to [pages.cloudflare.com](https://pages.cloudflare.com)** and sign up (free)
2. **Connect GitHub:**
   - Click "Create a project"
   - Connect your GitHub account
   - Select your repository
   - Build settings:
     - **Framework preset**: None
     - **Build command**: (leave empty)
     - **Build output directory**: `/`
   - Click "Save and Deploy"

**Your site URL:** `https://[project-name].pages.dev`

**Benefits:**
- ✅ No build queues
- ✅ Fast global CDN
- ✅ Free unlimited bandwidth
- ✅ Automatic HTTPS
- ✅ Custom domains

---

## Option 4: GitHub Pages

### Step-by-step deployment:

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click on **Settings** (top menu)
   - Scroll down to **Pages** in the left sidebar
   - Under **Source**, select:
     - **Branch**: `main`
     - **Folder**: `/ (root)`
   - Click **Save**

3. **Wait for deployment:**
   - GitHub will build and deploy your site (usually takes 1-2 minutes)
   - You'll see a green checkmark when it's ready
   - Your site will be available at: `https://[your-username].github.io/[repository-name]`

4. **Custom domain (optional):**
   - In the same Pages settings, you can add a custom domain
   - Add a `CNAME` file in the root with your domain name

**Note:** Make sure `index.html` is in the root of your repository!

---

## Option 5: Render (Simple & Reliable)

### Deploy in 3 Minutes:

1. **Go to [render.com](https://render.com)** and sign up (free)
2. **Create Static Site:**
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Settings:
     - **Name**: Your project name
     - **Branch**: `main`
     - **Root Directory**: `/`
     - **Build Command**: (leave empty)
     - **Publish Directory**: `/`
   - Click "Create Static Site"

**Your site URL:** `https://[project-name].onrender.com`

**Benefits:**
- ✅ Simple interface
- ✅ Free SSL
- ✅ Custom domains
- ✅ Auto-deploy from Git

---

## Option 6: Surge.sh (Command Line - Super Fast)

### Deploy in 1 Minute:

1. **Install Surge:**
   ```bash
   npm install -g surge
   ```

2. **Deploy:**
   ```bash
   cd avplastconfort
   surge
   ```
   - Enter your email
   - Choose a domain (or use suggested)
   - Done!

**Your site URL:** `https://[your-name].surge.sh`

**Benefits:**
- ✅ Instant deployment
- ✅ No account needed (first time)
- ✅ Free SSL
- ✅ Custom domains

---

## Comparison Table

| Platform | Speed | Ease | Custom Domain | Git Integration |
|----------|-------|------|----------------|-----------------|
| **Netlify** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Free | ✅ Yes |
| **Vercel** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Free | ✅ Yes |
| **Cloudflare Pages** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Free | ✅ Yes |
| **GitHub Pages** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Free | ✅ Yes |
| **Render** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Free | ✅ Yes |
| **Surge** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ✅ Free | ❌ No |

---

## My Recommendation

**For fastest deployment:** Use **Netlify** (drag & drop) - literally 30 seconds!

**For best performance:** Use **Vercel** or **Cloudflare Pages**

**For command line fans:** Use **Surge.sh**

---

## Pre-deployment Checklist

- [x] All files organized in proper folder structure
- [ ] Optimize all images (compress for web)
- [ ] Update contact information (email, phone)
- [ ] Test all links and forms
- [ ] Verify all images load correctly
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test responsive design on mobile devices
- [ ] Update meta tags with actual domain
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure form submission email (FormSubmit)
- [ ] Verify all internal links work correctly
- [ ] Check that all pages are accessible

---

## File Structure for Deployment

Ensure your deployment includes:

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── logo/
│   ├── hero/
│   ├── products/
│   ├── portfolio/
│   └── team/
├── pages/
│   ├── garantie.html
│   ├── montaj.html
│   ├── service.html
│   ├── termeni-si-conditii.html
│   └── projects/
│       └── (6 project files)
└── README.md
```

**Important:** All file paths are relative, so the structure must be maintained.

---

## Troubleshooting

### Site Not Loading?

1. **Check the file structure**: `index.html` must be in the root directory
2. **Check file paths**: All paths should be relative (not absolute)
3. **Check images**: Verify all image files are committed
4. **Clear browser cache**: Ctrl+F5 or Cmd+Shift+R
5. **Check browser console**: Look for 404 errors

### Images Not Loading?

- Check that image paths are correct (relative paths like `images/logo/logo.png`)
- Make sure all image files are committed to the repository
- Verify folder structure matches the paths in HTML

### Links Not Working?

- Verify all internal links use relative paths
- Check that file structure matches link paths
- Ensure all HTML files are in correct directories

### Form Not Working?

- Verify FormSubmit email is correct in `index.html`
- Check browser console for JavaScript errors
- Ensure `js/main.js` is loading correctly

---

## Custom Domain Setup

### For Netlify/Vercel/Cloudflare:

1. Add your domain in platform settings
2. Update DNS records:
   - Type: `CNAME`
   - Name: `@` or `www`
   - Value: Platform-provided URL
3. SSL certificate is automatically provisioned

### For GitHub Pages:

1. In Pages settings, enter your custom domain
2. Add a `CNAME` file in the root with your domain:
   ```
   example.com
   ```
3. Configure DNS records with your domain provider

---

## Updating Your Site

After making changes:

1. Commit and push to `main` branch:
   ```bash
   git add .
   git commit -m "Update website"
   git push origin main
   ```

2. Platform will automatically rebuild and deploy (usually within 1-2 minutes)

---

## Important Notes

- ✅ `index.html` must be in the root directory
- ✅ All file paths should be relative (not absolute)
- ✅ Static hosting supports HTML, CSS, and JavaScript only
- ✅ No server-side code (PHP, Python, etc.) will work
- ✅ HTTPS is enabled by default on all platforms
- ✅ Free for public repositories

---

## Need Help?

- [Netlify Documentation](https://docs.netlify.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
