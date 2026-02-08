# AV PLAST CONFORT - Website

Professional website for AV PLAST CONFORT - Premium Windows and Doors company based in Târgu Mureș, Romania.

## Project Structure

```
avplastconfort/
├── index.html                      # Main homepage
├── css/
│   └── styles.css                 # All styles and CSS
├── js/
│   └── main.js                    # JavaScript functionality
├── images/
│   ├── logo/
│   │   └── logo.png               # Company logo
│   ├── hero/
│   │   └── hero-image.jpg         # Hero section image
│   ├── products/                  # Product images
│   ├── portfolio/                 # Portfolio project images
│   └── team/                      # Team member photos
├── pages/
│   ├── garantie.html              # Warranty information page
│   ├── montaj.html                # Installation services page
│   ├── service.html               # Post-sale service page
│   ├── termeni-si-conditii.html   # Terms and conditions page
│   └── projects/                  # Project detail pages
│       ├── proiect-casa-moderna-somusca.html
│       ├── proiect-apartament-centru.html
│       ├── proiect-vila-premium-tudor.html
│       ├── proiect-spatiu-comercial.html
│       ├── proiect-casa-traditionala.html
│       └── proiect-inchidere-terasa.html
├── README.md
└── DEPLOYMENT.md
```

## Features

- **Responsive Design**: Fully responsive layout that works on all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured content
- **Performance**: Optimized images and efficient CSS/JS
- **Accessibility**: Proper alt tags, semantic structure, and ARIA labels
- **Form Handling**: Contact form with success modal (no page redirect)
- **Horizontal Scrolling Reviews**: Interactive review section with smooth scrolling
- **Complete Information Pages**: Warranty, installation, service, and terms pages

## Pages

### Main Pages
- **Homepage** (`index.html`): Main landing page with all sections
- **Warranty** (`pages/garantie.html`): Warranty information and terms
- **Installation** (`pages/montaj.html`): Professional installation services
- **Service** (`pages/service.html`): Post-sale service and maintenance
- **Terms & Conditions** (`pages/termeni-si-conditii.html`): Legal terms and conditions

### Project Pages
- 6 detailed project showcase pages in `pages/projects/`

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

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with variables, flexbox, grid, and animations
- **Vanilla JavaScript (ES6+)**: No frameworks, pure JavaScript
- **Google Fonts**: Inter & Poppins font families

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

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

- Update text content in HTML files
- Replace images in `images/` folders
- Modify contact information in the contact section

### Form Submission

The contact form uses FormSubmit service. Update the form action in `index.html`:

```html
<form action="https://formsubmit.co/your-email@example.com" method="POST">
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

Quick deployment options:
- **Netlify**: Drag & drop deployment
- **Vercel**: Git integration
- **GitHub Pages**: Free static hosting
- **Cloudflare Pages**: Fast global CDN

## License

© 2026 AV PLAST CONFORT. All rights reserved.

## Contact

For questions about this website, contact: contact@avplastconfort.ro
