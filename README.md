# AV PLAST CONFORT - Website

Professional website for AV PLAST CONFORT - Premium Windows and Doors company based in Târgu Mureș, Romania.

## Project Structure

```
avplastconfort/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styles and CSS
├── js/
│   └── main.js           # JavaScript functionality
├── images/
│   ├── logo/
│   │   └── logo.png      # Company logo
│   ├── hero/
│   │   └── hero-image.jpg # Hero section image
│   ├── products/
│   │   ├── product-pvc.jpg
│   │   ├── product-aluminiu.jpg
│   │   ├── product-usi-intrare.jpg
│   │   └── product-usi-culisante.jpg
│   ├── portfolio/
│   │   ├── portfolio-1.jpg
│   │   ├── portfolio-2.jpg
│   │   ├── portfolio-3.jpg
│   │   ├── portfolio-4.jpg
│   │   ├── portfolio-5.jpg
│   │   └── portfolio-6.jpg
│   └── team/
│       ├── owner1.png
│       └── owner2.png
└── README.md
```

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Optimized images and efficient CSS/JS
- **Accessibility**: Proper alt tags and semantic structure

## Local Development

### Using Python HTTP Server

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

### Using Node.js (http-server)

```bash
npx http-server -p 8000
```

### Using PHP

```bash
php -S localhost:8000
```

## Deployment

### Static Hosting Options

1. **Netlify**
   - Drag and drop the project folder
   - Or connect via Git

2. **Vercel**
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel`

3. **GitHub Pages**
   - Push to GitHub repository
   - Enable GitHub Pages in repository settings
   - Select main branch

4. **Traditional Web Hosting**
   - Upload all files via FTP/SFTP
   - Ensure `index.html` is in the root directory
   - Maintain folder structure

### Pre-deployment Checklist

- [ ] Optimize all images (compress for web)
- [ ] Update contact information
- [ ] Test all links and forms
- [ ] Verify all images load correctly
- [ ] Test on multiple browsers
- [ ] Test responsive design on mobile devices
- [ ] Update meta tags with actual domain
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure form submission backend (if needed)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript (ES6+)
- Google Fonts (Inter & Poppins)

## Customization

### Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary: #1e3a8a;
    --primary-light: #3b82f6;
    --primary-dark: #1e40af;
    /* ... */
}
```

### Content

- Update text content in `index.html`
- Replace placeholder images in `images/` folders
- Modify contact information in the contact section

### Functionality

- Form submission: Currently shows alert. Update `js/main.js` to connect to backend API
- Image loading: Modify paths in `js/main.js` if image structure changes

## License

© 2026 AV PLAST CONFORT. All rights reserved.

## Contact

For questions about this website, contact: contact@avplastconfort.ro

