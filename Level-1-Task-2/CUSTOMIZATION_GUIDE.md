# Portfolio Page - Setup & Customization Guide

## ✅ Project Created Successfully!

Your portfolio is now ready at:
```
C:\Users\srika\OneDrive\Desktop\srinivas xxx\OIBSIP\Level-1-Task-2\
├── index.html          (Portfolio structure)
├── style.css           (Modern styling & animations)
├── script.js           (Interactivity & mobile menu)
└── assets/             (Folder for images)
```

---

## 📋 Sections Included

✅ **Navigation Bar** - Sticky with smooth scroll links
✅ **Hero Section** - Welcome message with CTA buttons
✅ **About Section** - Personal bio and background
✅ **Skills Section** - Technical skills in 4 categories
✅ **Projects Section** - 6 featured projects with badges
✅ **Experience Section** - Timeline of internships & education
✅ **Contact Section** - Form + contact information
✅ **Footer** - Social links and copyright

---

## 🎨 Customization Guide

### 1. **Update Personal Information**

Open `index.html` and find these sections:

#### Hero Section - Line 44-48
```html
<h1>Hi, I'm Srikar</h1>
<p class="tagline">CSE Student | Web Developer | AI Enthusiast</p>
<p class="description">Currently pursuing B.Tech...</p>
```
**Change to your name, tagline, and bio**

#### Contact Information - Line 273-291
```html
<a href="mailto:srikar.siddabattini9@gmail.com">
<a href="tel:+919876543210">
<a href="https://github.com/Srinu725">
```
**Update with your email, phone, and GitHub**

#### Footer - Line 305
```html
<p>&copy; 2025 Srikar Siddabattini. All rights reserved.</p>
```
**Change to your name**

---

### 2. **Add Your Profile Photo**

1. **Save your photo** as `profile.jpg` in `assets/` folder
2. **Update HTML** - Replace placeholder (Line 50-53):

```html
<!-- OLD -->
<div class="image-placeholder">
    <span>Your Photo Here</span>
</div>

<!-- NEW -->
<img src="assets/profile.jpg" alt="Your Name" class="profile-photo">
```

3. **Add CSS** - Add to `style.css` (after `.image-placeholder` section):

```css
.profile-photo {
    width: 100%;
    border-radius: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    object-fit: cover;
}
```

---

### 3. **Update Skills Section** - Line 130-167

Modify the skill categories and tags:

```html
<div class="skill-category">
    <h3>Your Category</h3>
    <div class="skill-tags">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
        <span class="skill-tag">Skill 3</span>
    </div>
</div>
```

---

### 4. **Update Projects Section** - Line 173-250

Edit project cards with your projects:

```html
<div class="project-card">
    <div class="project-header">
        <h3>Your Project Name</h3>
        <span class="project-badge">Category</span>
    </div>
    <p class="project-tech">Tech Stack</p>
    <p class="project-description">Project description...</p>
    <div class="project-links">
        <a href="your-project-link" class="project-link">View Project →</a>
    </div>
</div>
```

---

### 5. **Update Experience Timeline** - Line 258-281

Modify your experience entries:

```html
<div class="timeline-item">
    <div class="timeline-date">Start Date - End Date</div>
    <h3>Your Position</h3>
    <p class="company">Company Name</p>
    <p class="timeline-description">Description of what you did...</p>
</div>
```

---

## 🚀 Testing Checklist

Open `index.html` in your browser:

### Desktop View
- [ ] Navigation bar is visible and sticky
- [ ] Hero section displays with gradient background
- [ ] Both CTA buttons work (scroll to sections)
- [ ] All section titles visible with underline
- [ ] Hover effects work on cards and links
- [ ] Contact form can be filled and submitted
- [ ] Footer displays correctly
- [ ] No console errors (F12)

### Mobile View (F12 → Device Toolbar)
- [ ] Hamburger menu appears on tablet/mobile
- [ ] Menu toggles open/close when clicked
- [ ] Menu closes when you click a link
- [ ] Hero section stacks vertically
- [ ] Cards display as single column
- [ ] Form fields stack on top of each other
- [ ] No horizontal scrolling
- [ ] Touch-friendly button sizes

### Responsive Breakpoints to Test
- [ ] Desktop: 1200px+ (Full layout)
- [ ] Tablet: 768px-1199px (2-column to 1-column)
- [ ] Mobile: 480px-767px (1-column, hamburger menu)
- [ ] Small Phone: < 480px (Optimized sizing)

---

## 🌐 Color Customization

In `style.css`, update `:root` variables (Line 12-20):

```css
:root {
    --primary: #2563eb;      /* Blue - Main color */
    --secondary: #1e40af;    /* Dark Blue */
    --accent: #7c3aed;       /* Purple - Accents */
    --dark: #0f172a;         /* Dark background */
    --light: #f1f5f9;        /* Light background */
    --gray: #64748b;         /* Text gray */
    --white: #ffffff;        /* White */
}
```

**Popular color combinations:**
- **Professional Blue**: `#2563eb`, `#1e40af`, `#3b82f6`
- **Modern Purple**: `#7c3aed`, `#6d28d9`, `#a855f7`
- **Warm Orange**: `#ea580c`, `#c2410c`, `#f97316`
- **Fresh Green**: `#16a34a`, `#15803d`, `#22c55e`

---

## 📱 Add Custom Fonts (Optional)

Add to `<head>` in HTML:

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Update `style.css`:

```css
body {
    font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

---

## 🔗 Social Links

Update `index.html` Line 302-305:

```html
<a href="https://github.com/YourUsername" class="social-icon">GitHub</a>
<a href="https://linkedin.com/in/yourprofile" class="social-icon">LinkedIn</a>
<a href="https://twitter.com/yourhandle" class="social-icon">Twitter</a>
```

---

## 🎯 Next Steps

1. **Customize all personal information**
2. **Add your profile photo** to `assets/`
3. **Update your projects** with actual project links
4. **Test thoroughly** on desktop and mobile
5. **Deploy to GitHub Pages** when ready

---

## ✨ Features Included

✅ Sticky Navigation with smooth scroll
✅ Mobile-responsive hamburger menu
✅ Smooth animations and transitions
✅ Hover effects on all interactive elements
✅ Contact form with validation
✅ Timeline for experience display
✅ Skill tags for easy scanning
✅ Project cards with badges
✅ Modern gradient backgrounds
✅ Responsive grid layouts
✅ Intersection Observer for scroll animations
✅ Professional typography

---

## 📦 File Sizes

- `index.html` - ~10 KB
- `style.css` - ~15 KB
- `script.js` - ~2 KB
- **Total** - ~27 KB (Very fast loading!)

---

**Ready to deploy? Follow the GitHub Pages instructions next!** 🚀
