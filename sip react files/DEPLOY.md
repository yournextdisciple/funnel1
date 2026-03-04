# Deploying to yournextdisciple.online (WordPress)

## You Have 3 Options:

---

## OPTION 1: REPLACE WORDPRESS (Recommended - Easiest)
Upload the built React app directly to your hosting root.

### Step-by-Step:
1. **Download your project** from the code editor (click the download/export button)
2. **Unzip** the downloaded file on your computer
3. **Install Node.js** from https://nodejs.org (if not installed)
4. **Open Terminal/Command Prompt** and navigate to the project folder:
   ```bash
   cd path/to/your-project
   ```
5. **Install dependencies:**
   ```bash
   npm install
   ```
6. **Build the project:**
   ```bash
   npm run build
   ```
7. This creates a `dist/` folder with these files:
   ```
   dist/
   ├── index.html
   ├── assets/
   │   ├── index-xxxxx.js
   │   └── index-xxxxx.css
   └── ...
   ```
8. **Login to your hosting cPanel** (where yournextdisciple.online is hosted)
9. **Go to File Manager** → `public_html/`
10. **Backup** your current WordPress files (download them first!)
11. **Delete** all WordPress files in `public_html/`
12. **Upload** everything from the `dist/` folder into `public_html/`
13. Visit **yournextdisciple.online** - your funnel is live!

---

## OPTION 2: USE A SUBDOMAIN (Keep WordPress + Add Funnel)
Put the funnel on a subdomain like `funnel.yournextdisciple.online`

### Step-by-Step:
1. **In cPanel** → Subdomains → Create: `funnel.yournextdisciple.online`
2. Set document root to: `/public_html/funnel`
3. **Build the project** (same as Option 1, steps 1-7)
4. **Upload** the `dist/` folder contents to `/public_html/funnel/`
5. Visit **funnel.yournextdisciple.online**

---

## OPTION 3: EMBED IN WORDPRESS PAGE (Keep WordPress)
Embed the funnel inside a WordPress page using an iframe.

### Step-by-Step:
1. **Deploy to Vercel first** (free):
   - Go to https://vercel.com
   - Sign up with GitHub
   - Push your code to GitHub
   - Import project → Deploy
   - Get URL like: `your-funnel.vercel.app`

2. **In WordPress** → Pages → Add New
3. Switch to **HTML/Code editor**
4. Paste this code:
   ```html
   <iframe 
     src="https://your-funnel.vercel.app" 
     width="100%" 
     height="2000px" 
     frameborder="0"
     style="border:none; overflow:hidden;">
   </iframe>
   ```
5. Publish the page

---

## OPTION 4: DEPLOY TO VERCEL (Free, Fastest)
No hosting changes needed. Get a free URL instantly.

### Step-by-Step:
1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "funnel"
   git remote add origin https://github.com/YOUR-USERNAME/your-repo.git
   git push -u origin main
   ```
2. Go to **https://vercel.com** → Sign up → Import from GitHub
3. Select your repo → Deploy
4. Get URL: `your-project.vercel.app`
5. **Custom Domain**: In Vercel → Settings → Domains → Add `yournextdisciple.online`
6. **Update DNS** at your domain registrar:
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com`

---

## HOW TO BUILD (All Options Need This)

### On Your Computer:
```bash
# 1. Make sure Node.js is installed
node --version    # Should show v18+ 

# 2. Navigate to project folder
cd your-project-folder

# 3. Install dependencies
npm install

# 4. Build for production
npm run build

# 5. Your files are in the dist/ folder - upload these!
```

### Can't Install Node.js?
Use **StackBlitz** or **CodeSandbox**:
1. Upload your project to https://stackblitz.com
2. Run `npm run build` in the terminal
3. Download the `dist/` folder

---

## DNS SETTINGS (If Using Custom Domain with Vercel/Netlify)

### For yournextdisciple.online → Vercel:
| Type  | Name | Value                    |
|-------|------|--------------------------|
| A     | @    | 76.76.21.21              |
| CNAME | www  | cname.vercel-dns.com     |

### For yournextdisciple.online → Netlify:
| Type  | Name | Value                          |
|-------|------|--------------------------------|
| A     | @    | 75.2.60.5                      |
| CNAME | www  | your-site.netlify.app          |

---

## QUICK SUMMARY

| Method | Difficulty | Cost | Keep WordPress? |
|--------|-----------|------|-----------------|
| Replace WordPress | Easy | Free (existing hosting) | No |
| Subdomain | Medium | Free (existing hosting) | Yes |
| Embed iframe | Easy | Free (Vercel) | Yes |
| Vercel + Custom Domain | Easy | Free | No |

---

## NEED HELP?
- Your hosting provider's support can help with cPanel/File Manager
- Vercel has great docs: https://vercel.com/docs
- The build command is always: `npm run build`
