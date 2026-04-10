# Mid Wales Motorcycle Tours - Modern UI

A modern, responsive website for Mid Wales Motorcycle Tours, built with React, Vite, and Tailwind CSS. This redesign maintains all the original content and structure while providing a contemporary user experience with smooth animations and interactions.

## Features

- **Modern Design**: Clean, contemporary UI with gradient accents and smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Components**: Hover effects, transitions, and micro-interactions throughout
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Functional contact form with validation
- **Team Profiles**: Modern card-based team member presentations
- **Testimonials**: Customer reviews with ratings and tour information
- **Performance Optimized**: Fast loading with Vite build system

## Technology Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast development server and build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 16+ installed on your system

### Installation

1. Clone or download the project files
2. Navigate to the project directory:
   ```bash
   cd mid-wales-motorcycle-tours
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Production Build

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
mid-wales-motorcycle-tours/
src/
  components/
    Navigation.jsx    # Sticky navigation with mobile menu
    Hero.jsx          # Hero section with call-to-action
    Features.jsx      # Features showcasing local expertise
    Team.jsx          # Team member profiles
    Testimonials.jsx  # Customer testimonials
    Contact.jsx       # Contact form and information
    Footer.jsx        # Comprehensive footer
  App.jsx             # Main application component
  main.jsx           # Application entry point
  index.css          # Global styles and Tailwind imports
index.html           # HTML template
package.json         # Dependencies and scripts
tailwind.config.js   # Tailwind configuration
vite.config.js       # Vite configuration
```

## Design Highlights

### Color Scheme
- Primary: Red gradient (#ef4444 to #1e293b)
- Secondary: Slate gray palette
- Clean white backgrounds with subtle gradients

### Typography
- Inter font family for modern readability
- Gradient text effects for headings
- Responsive font sizes

### Animations
- Scroll-triggered animations using Framer Motion
- Hover effects on interactive elements
- Smooth page transitions
- Loading animations

### Responsive Features
- Mobile-first approach
- Collapsible navigation menu
- Flexible grid layouts
- Touch-friendly interface

## Content Sections

The website maintains all original content from the template:

1. **Hero**: Compelling introduction with call-to-action
2. **About/Features**: Local expertise, Mid Wales tours, and community focus
3. **Team**: Richard (Guest Relations), Brian (Lead Guide), Simon (Logistics)
4. **Testimonials**: Customer reviews from Sarah, David, and James
5. **Contact**: Contact form, business hours, and contact information
6. **Footer**: Links, newsletter signup, and social media

## Customization

### Colors
Edit `tailwind.config.js` to modify the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      secondary: { /* your colors */ }
    }
  }
}
```

### Content
Update the content in each component file to modify text, images, or structure.

### Animations
Adjust animation settings in component files using Framer Motion props.

## Browser Support

- Chrome/Chromium 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

© 2024 Mid Wales Motorcycle Tours. All rights reserved.
