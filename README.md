# Avinash Singh - Professional Portfolio Website

Welcome! This is your professional portfolio website built with **HTML, CSS, and Vanilla JavaScript**. It's designed specifically for a Creative & Video Editing internship application.

---

## 📁 Project Structure

```
portfolio/
├── index.html                    # Main webpage (all content in one file)
├── css/
│   └── style.css                # All styling and animations
├── js/
│   └── script.js                # Interactive functionality
├── assets/
│   ├── images/                  # Put your project images here
│   ├── videos/                  # Put your video files here
│   └── icons/                   # Put custom icons here
└── README.md                     # This file
```

---

## 🚀 Getting Started

### 1. Open the Website Locally

**Option A: Using VS Code Live Server**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your website will open in the browser automatically

**Option B: Direct File Opening**
- Double-click `index.html` to open in your default browser

**Option C: Simple HTTP Server (Python)**
```bash
# Navigate to your portfolio folder
cd portfolio

# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### 2. Test the Website
- ✅ Navigate using the navbar
- ✅ Click the hamburger menu on mobile
- ✅ Test portfolio filters (click "Video Editing", "Graphic Design", etc.)
- ✅ Hover over project cards
- ✅ Click "View My Work" button to scroll to portfolio
- ✅ Test the back-to-top button (appears when you scroll down)

---

## 🎨 Customization Guide

### 1. Replace Your Email, LinkedIn & GitHub

**WHERE TO FIND PLACEHOLDERS:**

Search for these strings in `index.html` and replace them:

- `[Your Email]` → Your email address
- `[Your LinkedIn URL]` → Your LinkedIn profile link
- `[Your GitHub URL]` → Your GitHub profile link

**LOCATIONS TO REPLACE:**

- Contact section (Contact links)
- Footer (footer links)
- Mail link: `mailto:[Your Email]`

**Example:**
```html
<!-- Before -->
<a href="mailto:[Your Email]" class="contact-link">

<!-- After -->
<a href="mailto:avinash@email.com" class="contact-link">
```

---

### 2. Add Your Profile Photo

**Step 1: Prepare Your Photo**
- Size: 300x300 pixels (square recommended)
- Format: JPG or PNG
- Location: Save as `assets/images/profile.jpg` (or .png)

**Step 2: Replace the Placeholder**

Find this section in `index.html`:

```html
<div class="profile-placeholder">
    <div class="placeholder-content">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <!-- ... SVG code ... -->
        </svg>
        <p>Your Photo Here</p>
    </div>
</div>
```

Replace with:

```html
<div class="profile-placeholder">
    <img src="assets/images/profile.jpg" alt="Avinash Singh" style="width: 100%; height: 100%; object-fit: cover; border-radius: 16px;">
</div>
```

---

### 3. Add Your Portfolio Projects (IMPORTANT!)

The portfolio currently has **placeholder projects**. Replace them with your actual work.

**Step 1: Prepare Your Images**
- Size: At least 400x300 pixels (landscape)
- Format: JPG or PNG
- Save to: `assets/images/`

**Step 2: Update Portfolio Cards**

Open `index.html` and find the portfolio grid section. Each project card looks like:

```html
<!-- PROJECT 1: Instagram Reel Edit -->
<div class="portfolio-card" data-category="video-editing">
    <div class="card-media">
        <img src="assets/images/project-1.jpg" alt="Instagram Reel Edit" class="card-image">
        <!-- ... -->
    </div>
    <div class="card-content">
        <span class="card-category">Video Editing</span>
        <h3 class="card-title">Instagram Reel Edit</h3>
        <p class="card-description">Professional reel edit with smooth transitions and beat-synchronized music.</p>
    </div>
</div>
```

**To add your project:**

1. Replace `src="assets/images/project-1.jpg"` with your image path
2. Update `alt="Instagram Reel Edit"` with your project name
3. Change `data-category="video-editing"` to appropriate category:
   - `video-editing`
   - `graphic-design`
   - `social-media`
   - `web-development`
4. Update the card category badge: `<span class="card-category">Video Editing</span>`
5. Update title: `<h3 class="card-title">Instagram Reel Edit</h3>`
6. Update description: `<p class="card-description">Your description</p>`

**Example - Your Real Project:**

```html
<div class="portfolio-card" data-category="video-editing">
    <div class="card-media">
        <img src="assets/images/my-reel-1.jpg" alt="Beach Sunset Reel" class="card-image">
        <div class="card-overlay">
            <a href="#" class="view-btn">View Project</a>
        </div>
    </div>
    <div class="card-content">
        <span class="card-category">Video Editing</span>
        <h3 class="card-title">Beach Sunset Reel</h3>
        <p class="card-description">4K beach footage edited with smooth transitions and trending music synchronization.</p>
    </div>
</div>
```

---

### 4. Add Video Projects

To add video files as portfolio projects:

**Step 1: Upload Your Video**
- Save to: `assets/videos/my-video.mp4` (or .webm, .mov)

**Step 2: Replace Image with Video**

```html
<div class="portfolio-card" data-category="video-editing">
    <div class="card-media">
        <video controls poster="assets/images/video-thumbnail.jpg" style="width: 100%; height: 100%; object-fit: cover;">
            <source src="assets/videos/my-video.mp4" type="video/mp4">
            Your browser doesn't support HTML5 video.
        </video>
        <div class="card-overlay">
            <a href="#" class="view-btn">View Project</a>
        </div>
    </div>
    <div class="card-content">
        <span class="card-category">Video Editing</span>
        <h3 class="card-title">Your Video Title</h3>
        <p class="card-description">Your video description.</p>
    </div>
</div>
```

---

### 5. Add Your Resume

**Step 1: Prepare Your Resume**
- Format: PDF file
- Name: `Avinash-Singh-Resume.pdf` (or keep the current name)
- Location: Save to `assets/Avinash-Singh-Resume.pdf`

**Step 2: Verify Link**
The download link is already in the Resume section:
```html
<a href="assets/Avinash-Singh-Resume.pdf" download class="btn btn-primary">Download Resume</a>
```

If your resume filename is different, update the `href` attribute.

---

### 6. Update Experience Section

The experience section shows your real experience. Update it with your actual details.

Find the experience cards and update:

```html
<div class="experience-card">
    <div class="experience-header">
        <h3>Your Experience Title</h3>
        <span class="experience-type">Experience / Learning / Interest</span>
    </div>
    <p class="experience-description">
        Your description of the experience.
    </p>
</div>
```

---

### 7. Change Colors

All colors are defined using **CSS Variables** at the top of `css/style.css`:

```css
:root {
    /* Color Palette */
    --primary-color: #6366f1;        /* Main color (purple) */
    --secondary-color: #a855f7;      /* Secondary color */
    --accent-color: #ec4899;         /* Accent color */
    --dark-bg: #0f172a;              /* Dark background */
    /* ... more variables ... */
}
```

To change the color theme:
1. Open `css/style.css`
2. Find the `:root { }` section at the top
3. Change the hex color codes
4. Save the file
5. Refresh your browser

**Quick Color Palettes:**

**Modern Purple** (Current)
```css
--primary-color: #6366f1;
--secondary-color: #a855f7;
```

**Ocean Blue**
```css
--primary-color: #0ea5e9;
--secondary-color: #06b6d4;
```

**Sunset Orange**
```css
--primary-color: #f97316;
--secondary-color: #ec4899;
```

**Forest Green**
```css
--primary-color: #10b981;
--secondary-color: #14b8a6;
```

---

## 📱 Responsive Design

The website works perfectly on:
- ✅ Desktop (1200px+)
- ✅ Laptop (1024px+)
- ✅ Tablet (768px and below)
- ✅ Mobile (480px and below)

**Test on Mobile:**
1. Open website in your browser
2. Press `F12` or `Right-click → Inspect`
3. Click the device icon (top-left)
4. Test different screen sizes

---

## 🔍 Portfolio Filtering

The portfolio filtering works automatically! No setup needed.

**How it works:**
- Click filter buttons to show/hide projects by category
- The filtering is done by `data-category` attribute
- Each project card has a `data-category` that matches the filter button value

**Categories:**
- `video-editing` → Video Editing projects
- `graphic-design` → Graphic Design projects
- `social-media` → Social Media projects
- `web-development` → Web Development projects

---

## 🔗 Important Links to Update

Before sharing your portfolio, make sure to replace these:

**In index.html:**

1. **Contact Section**
   - `[Your Email]` - your email address
   - `[Your LinkedIn URL]` - LinkedIn profile link
   - `[Your GitHub URL]` - GitHub profile link

2. **Footer**
   - Same replacements as above

3. **Google Drive Link**
   - Already set up: `https://drive.google.com/drive/folders/1RdwrnusisavntFiXvFUw5QrhJGjSGQLB?usp=drive_link`
   - This link already opens your complete work folder

4. **Resume**
   - Place PDF at: `assets/Avinash-Singh-Resume.pdf`

---

## ✨ Features Included

✅ **Sticky Navigation Bar** - Navbar stays at top while scrolling  
✅ **Mobile Hamburger Menu** - Responsive menu for mobile devices  
✅ **Smooth Scrolling** - Smooth page transitions  
✅ **Portfolio Filtering** - Filter projects by category  
✅ **Hover Animations** - Cards and buttons have smooth hover effects  
✅ **Scroll Reveal** - Elements animate as you scroll down  
✅ **Back-to-Top Button** - Appears when you scroll down  
✅ **Responsive Design** - Works on all devices  
✅ **Video Support** - Display video files as projects  
✅ **Image Fallback** - Graceful handling of missing images  
✅ **Accessibility** - Semantic HTML, keyboard navigation  
✅ **SEO Optimized** - Proper meta tags and structure  

---

## 🚀 Deploy Your Website

### Option 1: Deploy on Netlify (FREE & EASY)

**Step 1: Prepare Your Files**
- Make sure all your images, videos, and resume are in the correct folders
- Double-check all placeholders are replaced

**Step 2: Create Netlify Account**
1. Go to: https://www.netlify.com
2. Sign up with GitHub, Google, or email

**Step 3: Deploy**
1. Drag and drop your `portfolio` folder onto Netlify
2. Your website will be live in seconds!
3. You'll get a URL like: `https://your-name-portfolio.netlify.app`

### Option 2: Deploy on Vercel (FREE)

**Step 1: Create Account**
1. Go to: https://vercel.com
2. Sign up with GitHub or email

**Step 2: Import Project**
1. Click "New Project"
2. Select "Import a Git Repository" or upload files
3. Deploy!

### Option 3: Deploy on GitHub Pages (FREE)

**Step 1: Create GitHub Repository**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main
```

**Step 2: Enable GitHub Pages**
1. Go to your repository settings
2. Find "GitHub Pages" section
3. Select main branch as source
4. Your website will be live at: `https://yourusername.github.io/portfolio/`

---

## 🐛 Troubleshooting

### Images Not Showing?
- Check that images are in `assets/images/` folder
- Verify the file extension (.jpg, .png, etc.)
- Check that the path in HTML matches exactly
- Make sure filename has no spaces

### Videos Not Playing?
- Save video as .mp4 format
- Place in `assets/videos/` folder
- Check browser support (try Chrome or Firefox)
- Video file size should be under 50MB for better performance

### Styling Not Applying?
- Make sure `css/style.css` is linked in `index.html`
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh the page (F5 or Ctrl+R)

### Portfolio Filtering Not Working?
- Check that `data-category` in cards matches filter button names
- Make sure JavaScript file is linked
- Check browser console for errors (F12)

### Links Not Working?
- Make sure paths are correct (case-sensitive on some servers)
- Use relative paths: `assets/images/photo.jpg`
- Test all links before deploying

---

## 📧 Contact & Support

**For Questions or Help:**
- Check the code comments in `index.html`, `css/style.css`, and `js/script.js`
- All files are clearly commented
- The code is simple and easy to understand

---

## 💡 Pro Tips

1. **Use Consistent Image Sizes** - All project images should be similar dimensions for a professional look
2. **Optimize Images** - Compress images to reduce file size: https://tinypng.com
3. **High-Quality Projects** - Show your best work. Quality > Quantity
4. **Keep Descriptions Concise** - 1-2 sentences per project
5. **Test on Mobile** - Always check how it looks on mobile before publishing
6. **Update Regularly** - Add new projects as you complete them
7. **Use the Google Drive Link** - Link showcases your complete portfolio
8. **Custom Domain** - Consider getting a domain name for professional look

---

## 📝 Quick Checklist Before Publishing

- [ ] Replaced [Your Email] with actual email
- [ ] Replaced [Your LinkedIn URL] with your profile
- [ ] Replaced [Your GitHub URL] with your profile
- [ ] Added profile photo to `assets/images/profile.jpg`
- [ ] Added at least 3 real portfolio projects
- [ ] Uploaded resume to `assets/Avinash-Singh-Resume.pdf`
- [ ] Tested all navigation links
- [ ] Tested portfolio filters
- [ ] Tested hamburger menu on mobile
- [ ] Tested video playback (if added)
- [ ] Checked for missing images
- [ ] Verified responsive design on mobile
- [ ] Tested on different browsers (Chrome, Firefox, Safari)
- [ ] Deployed on Netlify, Vercel, or GitHub Pages

---

## 🎉 You're Ready!

Your professional portfolio website is complete. Now:

1. **Customize it** with your information
2. **Add your projects** - Show your best work
3. **Test thoroughly** - Make sure everything works
4. **Deploy it** - Choose Netlify, Vercel, or GitHub Pages
5. **Share it** - Send to internship applications!

Good luck with your Creative & Video Editing internship application! 🚀

---

## 📄 License

This portfolio template is free to use and customize for personal use.

---

**Created:** 2026  
**Version:** 1.0  
**Made with ❤️ for creative professionals**
