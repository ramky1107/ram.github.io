# Ramakoti Reddy - AI Product Manager Portfolio

## Overview

A modern, interactive portfolio website showcasing my expertise in AI Product Management, technical skills, and professional achievements. Built with vanilla HTML, CSS, and JavaScript for optimal performance and user experience.

**Live Site:** [ramky1107.github.io](https://ramky1107.github.io)

## Features

### 🎯 Dynamic Sections
- **Home**: Hero section with professional summary and social links
- **Resume**: Tabbed interface covering:
  - Professional Summary
  - Work Experience
  - Core Skills with progress indicators
  - Education Background
- **Projects**: Filterable GitHub repositories with:
  - Project descriptions
  - Technology tags
  - Star ratings
  - Direct GitHub links
- **Contact**: Functional contact form with validation

### 🎨 Design & UX
- **Modern Aesthetic**: Dark theme with blue gradient accents
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Fade-in effects, hover states, and transitions
- **Interactive Elements**: 
  - Tabbed navigation system
  - Filterable project grid
  - Smooth section switching
  - Progress bar animations

### 🛠️ Technical Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Fonts**: Calibri, Arial (embedded via Google Docs PDF)
- **Styling**: CSS Grid, Flexbox, CSS Variables
- **Performance**: No external dependencies (except Font Awesome for icons)

## Project Structure

```
ramky1107.github.io/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
├── README.md           # This file
└── Ramakoti_Reddy_PN.pdf (Resume PDF)
```

## Installation & Setup

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ramky1107/ramky1107.github.io.git
   cd ramky1107.github.io
   ```

2. **Start a local server:**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```

3. **Open in browser:**
   Navigate to `http://localhost:8000`

### Direct Opening
Simply open `index.html` in your web browser (some features work best with a local server)

## Usage

### Navigation
- Click navigation links to switch between sections
- Use the Resume tabs to view different information
- Filter projects by category (All, AI/ML, Web, Data)
- Hover over project cards for detailed information

### Customization

#### Update Portfolio Information
Edit the following in `index.html`:
- **Hero Section**: Update tagline, social links
- **Resume Content**: Modify experience, skills, education
- **Skills**: Add/remove skills and adjust progress percentages

#### Modify Project List
Edit the `loadGitHubProjects()` function in `script.js`:
```javascript
const projects = [
  {
    name: "Your Project Name",
    description: "Project description",
    url: "https://github.com/username/repo",
    language: "Python",
    stars: 25,
    category: "ai",
    topics: ["AI", "Analytics"]
  },
  // Add more projects...
];
```

#### Update Contact Form
The contact form in `script.js` currently shows a success notification. To enable email functionality:
- Use [Formspree](https://formspree.io/) - Easy form backend
- Use [Netlify Forms](https://www.netlify.com/products/forms/) - If deploying on Netlify
- Use [EmailJS](https://www.emailjs.com/) - Client-side email sending

#### Customize Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00a8e8;
    --dark-bg: #0f1419;
    --light-text: #e0e0e0;
    --card-bg: #1a1f2e;
    --accent: #00d9ff;
}
```

## Sections Breakdown

### Home Section
- **Purpose**: First impression, introduction
- **Content**: Hero image placeholder, professional tagline
- **Action Items**: Links to LinkedIn and GitHub

### Resume Section
- **Summary Tab**: Professional overview
- **Experience Tab**: Work history with key achievements
- **Skills Tab**: Technical and soft skills with proficiency bars
- **Education Tab**: Academic background

### Projects Section
- **Grid Display**: 3-column responsive layout
- **Filtering**: Sort by technology category
- **Details**: Description, language, stars, GitHub link

### Contact Section
- **Contact Information**: LinkedIn, GitHub, Email
- **Contact Form**: Name, Email, Message fields
- **Validation**: Required field checks

## Performance Optimization

- **No External Dependencies**: Fast load times (~100KB total)
- **Optimized CSS**: Minimal file size with efficient selectors
- **Vanilla JavaScript**: No framework overhead
- **CSS Animations**: GPU-accelerated transitions
- **Responsive Images**: Optimized for all screen sizes

## Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile Browsers (iOS Safari, Chrome Mobile)

## Deployment

### GitHub Pages (Recommended)

1. **Repository Settings**:
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Choose `main` branch and `/root` folder

2. **Custom Domain** (Optional):
   - Add CNAME file with your domain
   - Update DNS settings pointing to GitHub Pages

### Alternative Platforms

- **Netlify**: Connect GitHub, auto-deploy on push
- **Vercel**: Similar to Netlify, optimized for web projects
- **Firebase Hosting**: Google's hosting platform

## Key Features Explained

### Dynamic Navigation
```javascript
// Users click nav links without page reload
// Section content switches smoothly with fade animation
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    // Switch active section and link
    // Smooth scroll to top
  });
});
```

### Project Filtering
```javascript
// Users can filter projects by category
// Projects show/hide with smooth animations
filterButtons.forEach(button => {
  button.addEventListener('click', function() {
    const filter = this.getAttribute('data-filter');
    // Show/hide projects matching category
  });
});
```

### Resume Tabs
```javascript
// Click tabs to switch resume sections
// Active state styling for current tab
tabButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Switch active tab content
  });
});
```

## Future Enhancements

- [ ] Add blog section for AI PM insights
- [ ] Integrate GitHub API for real-time project data
- [ ] Add dark/light theme toggle
- [ ] Implement analytics tracking
- [ ] Add case studies for major projects
- [ ] Create newsletter signup
- [ ] Add testimonials section
- [ ] Implement search functionality

## LinkedIn Integration

Profile: [linkedin.com/in/ramakotip](https://www.linkedin.com/in/ramakotip/)

The LinkedIn link is featured prominently in:
- Hero section social buttons
- Contact section
- Footer area

## GitHub Integration

Repository: [github.com/ramky1107](https://github.com/ramky1107)

Featured projects are manually curated and listed in the Projects section.

## Resume

Your professional resume is available:
- **PDF Format**: Embedded in the portfolio
- **Download Link**: In the Resume tab
- **File**: `Ramakoti_Reddy_PN.pdf`

## Contact & Support

### Get in Touch
- **Email**: [your-email@example.com](mailto:your-email@example.com)
- **LinkedIn**: [ramakotiReddy](https://www.linkedin.com/in/ramakotip/)
- **GitHub**: [ramky1107](https://github.com/ramky1107)

## License

This portfolio is open source and available under the MIT License - feel free to fork and customize for your own use.

## Changelog

### Version 1.0 (Current)
- Initial portfolio launch
- Responsive design implementation
- Resume tabbed interface
- GitHub projects showcase
- Contact form integration
- Dark theme with smooth animations

## Credits

- **Design**: Modern and minimalist approach
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Calibri, Arial (embedded)
- **Inspiration**: Contemporary portfolio best practices

---

**Last Updated**: 2024
**Status**: Active & Maintained
**Visitors**: [View on GitHub](https://github.com/ramky1107/ramky1107.github.io)