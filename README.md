# Dev Martins Portfolio

> Premium personal portfolio for **Dev Martins** — Web Developer • Cybersecurity Student • Mobile Video Editor

---

## 🚀 Quick Start

1. Clone or download this repository
2. Open `index.html` in your browser — no server needed

---

## 📁 File Structure

```
dev-martins-portfolio/
├── index.html        # Main HTML (all sections)
├── style.css         # All styles (dark/light mode, responsive, animations)
├── script.js         # All interactivity (particles, typing, counters, slider)
├── favicon.svg       # SVG favicon
└── README.md         # This file
```

---

## ✅ Features

- 🌑 Futuristic dark mode + light mode toggle
- ✨ Animated particle background (interactive with mouse)
- ⌨️ Typing text effect (hero section)
- 🪟 Glassmorphism UI cards
- 💡 Glitch name animation
- 📊 Animated skill progress bars
- 🔢 Counter animation (stats section)
- 🎠 Auto-playing testimonials slider
- 🎯 Portfolio filter (All / Web / Design / Video)
- 📜 Scroll reveal animations
- 📱 Fully responsive (mobile / tablet / desktop)
- 🧭 Sticky navbar with active section detection
- 🔝 Back-to-top button
- 📬 Contact form with validation (EmailJS ready)

---

## 🖼️ Adding Your Profile Photo

Replace the placeholder in the About section:

```html
<!-- In index.html, find .about-img-placeholder and replace with: -->
<img src="./images/profile.jpg" alt="Dev Martins" class="profile-photo" />
```

Add CSS in style.css:
```css
.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--border-radius-lg);
}
```

---

## 📧 Enabling EmailJS (Contact Form)

1. Sign up at [https://www.emailjs.com](https://www.emailjs.com)
2. Create an **Email Service** (Gmail recommended)
3. Create an **Email Template** with variables: `{{user_name}}`, `{{user_email}}`, `{{subject}}`, `{{message}}`
4. Get your **Public Key**
5. Add this in `index.html` before `</body>`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   <script>emailjs.init('YOUR_PUBLIC_KEY');</script>
   ```
6. In `script.js`, find the `// Mock send` comment and replace with:
   ```js
   emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
     .then(() => {
       showStatus('✅ Message sent! I\'ll reply within 24 hours.', 'success');
       form.reset();
     })
     .catch(() => {
       showStatus('❌ Something went wrong. Please try WhatsApp instead.', 'error');
     });
   ```

---

## 📥 Adding Your CV

1. Place your CV PDF in a `/cv/` folder: `cv/dev-martins-cv.pdf`
2. In `index.html`, find `id="cvBtn"` and update:
   ```html
   <a href="./cv/dev-martins-cv.pdf" class="btn btn-nav" id="cvBtn" download>
   ```
3. In `script.js`, remove or comment out the `cvBtn` click handler (the alert)

---

## 🌐 Hosting on GitHub Pages

1. Create a GitHub repository named `dev-martins688.github.io` (or any name)
2. Upload all files to the repository
3. Go to **Settings → Pages**
4. Set source to **main branch / root folder**
5. Your site will be live at `https://dev-martins688.github.io`

**Custom domain:**
- Go to Settings → Pages → Custom domain
- Enter your domain (e.g. `devmartins.com`)
- Add a `CNAME` file with your domain name

---

## 🚀 Hosting on Netlify

### Drag & Drop (Easiest):
1. Go to [https://netlify.com](https://netlify.com) → Sign in
2. Click **"Add new site" → "Deploy manually"**
3. Drag your project folder into the upload area
4. Your site is live instantly with a `*.netlify.app` URL

### Via GitHub (Auto-deploy):
1. Push your portfolio to GitHub
2. On Netlify: **Add site → Import from Git → GitHub**
3. Select your repo → Deploy
4. Every push to `main` auto-deploys your site

---

## ✏️ Customization Checklist

- [ ] Replace `profile photo` in About section
- [ ] Add real `CV PDF` file  
- [ ] Configure `EmailJS` for contact form
- [ ] Update `portfolio project` screenshots and live links
- [ ] Add real `GitHub project links`
- [ ] Update testimonials with real client feedback
- [ ] Set real project counts in stats section
- [ ] Add Google Analytics (optional)

---

## 📬 Contact

- **WhatsApp:** +234 9117619348
- **Email:** progressoyekunle939@gmail.com
- **GitHub:** [dev-martins688](https://github.com/dev-martins688)
- **X:** [@POyekunle69017](https://x.com/POyekunle69017)

---

*Built with ❤️ by Dev Martins — Pure HTML, CSS & JavaScript. No frameworks.*
