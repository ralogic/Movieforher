# Deployment Guide 🚀

Deploy your movie website to the internet for FREE with Vercel!

## Option 1: Vercel (RECOMMENDED - Easiest) ⭐

### Prerequisites
- GitHub account (free at github.com)
- Your movie website files ready

### Step-by-Step

#### Step 1: Create GitHub Repository

1. Go to **github.com**
2. Click **"New"** (+ icon in top-right)
3. Repository name: `movie-website` (or your preferred name)
4. Description: "Personal movie website"
5. Select **"Public"** (so Vercel can see it)
6. Check **"Add a README file"**
7. Click **"Create repository"**

#### Step 2: Upload Your Files

1. In your new GitHub repository, click **"Add file"** → **"Upload files"**
2. Upload these files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `QUICKSTART.md`
   - `.gitignore`

⚠️ **DON'T upload the `movies` folder** (too large for GitHub)

3. Click **"Commit changes"**

#### Step 3: Deploy with Vercel

1. Go to **vercel.com**
2. Click **"Sign up"** (use your GitHub account)
3. Click **"Authorize Vercel by GitHub"**
4. Find your **"movie-website"** repository
5. Click **"Import"**
6. Click **"Deploy"** (keep default settings)
7. Wait 30-60 seconds...
8. **Success!** You get a live URL! 🎉

#### Step 4: Share Your Website

Your website is now live! You get a URL like:
```
https://movie-website-xyz.vercel.app
```

Share this URL with your girlfriend!

### Adding Videos to Deployed Site

⚠️ **Note**: Your `movies` folder isn't on GitHub/Vercel

**Two Solutions**:

**Solution 1: Using External Storage**
- Upload videos to a cloud service (Google Drive, OneDrive, AWS S3)
- Update `script.js` to use full URLs:
```javascript
videoFile: "https://your-cloud-storage-url/movie1.mp4",
downloadFile: "https://your-cloud-storage-url/movie1.mp4"
```

**Solution 2: Add Movies Folder to GitHub (Risky)**
- Only works if videos are small (GitHub has 100MB file limits)
- Upload videos to `movies` folder on GitHub
- Vercel will serve them automatically

**Recommended**: Use Solution 1 with Google Drive or Dropbox

---

## Option 2: GitHub Pages (Free, But Different)

### Advantages
- Simpler deployment
- No Vercel account needed
- Files stored on GitHub

### Disadvantages
- Slower for large video files
- More complicated video hosting

### Setup

1. Create GitHub repository (same as Option 1)
2. Go to repository **Settings**
3. Scroll to **"Pages"** section
4. Under "Source", select **"Deploy from a branch"**
5. Select **main** branch
6. Click **"Save"**
7. Your site is at: `https://username.github.io/movie-website`

---

## Option 3: Local Only (No Deployment)

If you just want to use locally without internet sharing:

1. Keep all files in your folder
2. Create `movies` subfolder with your videos
3. Update `script.js` with your movies
4. Open `index.html` in browser
5. Share by giving her the folder

**Pros**: Simplest, fast, no account needed
**Cons**: Only works on your computer

---

## Video Hosting Solutions

For deployed websites, you need to host videos somewhere:

### Google Drive (Free, Easy)

1. Upload video to Google Drive
2. Share publicly (right-click → Share → Make public)
3. Get the file ID from the sharing link
4. Use this format in script.js:
```javascript
videoFile: "https://drive.google.com/uc?id=FILE_ID&export=download",
downloadFile: "https://drive.google.com/uc?id=FILE_ID&export=download"
```

### OneDrive (Free, Easy)

1. Upload video to OneDrive
2. Share → Copy link
3. Modify link to direct download format
4. Use in script.js

### Dropbox (Free, 2GB)

1. Upload to Dropbox
2. Share → Get link
3. Change `?dl=0` to `?dl=1` at end
4. Use in script.js

### AWS S3 (Paid, Professional)

- Most reliable for large files
- Requires payment (but very cheap)
- Best for serious projects

---

## Troubleshooting Deployment

### Vercel shows blank page
- Check that `index.html` is in root directory
- Try redeploying: Go to Vercel → Project → Redeploy

### Videos won't play on deployed site
- Check video URLs are correct
- Make sure external videos are publicly accessible
- Test URL directly in browser address bar

### Website is slow
- Videos are too large
- Hosting service is overwhelmed
- Try converting to lower quality

### Files didn't upload to GitHub
- Check file sizes (GitHub has 100MB limit per file)
- Remove large files
- Use .gitignore to exclude movies folder

---

## After Deployment

### Share URL
Send your Vercel URL to your girlfriend:
```
https://movie-website-xyz.vercel.app
```

### Update Website
To add new movies:
1. Edit `script.js` locally
2. Commit and push to GitHub
3. Vercel automatically redeployes! (Wait 1-2 minutes)

### Custom Domain (Optional)
On Vercel:
1. Go to Project Settings
2. Domains
3. Add your custom domain
4. Follow DNS instructions

---

## Comparison Table

| Method | Setup Time | Cost | Speed | Best For |
|--------|-----------|------|-------|----------|
| **Vercel** | 10 min | Free | Fast | Most projects |
| **GitHub Pages** | 10 min | Free | Medium | Simple sites |
| **Local** | 3 min | Free | Very Fast | Testing |

---

## Quick Decision

**Want to share with girlfriend?** → Use Vercel ⭐
**Want simplicity?** → Use GitHub Pages
**Want just local?** → Skip deployment

---

## Support

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Pages Help**: https://pages.github.com
- **Can't figure it out?** Start with QUICKSTART.md

---

**Your website is about to be live!** 🚀🎬
