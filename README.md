# Allu Tirumala Venkatesh – Portfolio

A modern, responsive 3D portfolio website built with **React**, **Vite**, and **Three.js**, showcasing the education, skills, projects, programming achievements and certifications of Allu Tirumala Venkatesh, a B.Tech Computer Science and Engineering student at Srinivasa Institute of Engineering and Technology (SIET).

## Features

- **3D Interactive Elements** - Animations and 3D models using Three.js and React Three Fiber
- **Responsive Design** - Optimized for mobile, tablet, and desktop with Tailwind CSS
- **Education Timeline** - B.Tech CSE (SIET) and Intermediate MPC (Aditya Junior College)
- **Skills Section** - 3D skill balls plus the full categorized skills list
- **Project Showcase** - Portfolio website, Student Grade Calculator, Library Management System
- **Programming Achievements & Certifications** - LeetCode, HackerRank, GeeksforGeeks, Coursera, freeCodeCamp, LinkedIn Learning, NPTEL
- **Contact Section** - Opens a pre-filled email to the owner (no third-party mail service or API keys needed)

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Three.js / React Three Fiber** - 3D graphics
- **React Parallax Tilt** - Tilt effects on cards
- **ESLint / PostCSS** - Code quality and CSS transformations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/AlluTirumalaVenkatesh/Allu_Portfolio.git
cd Allu_Portfolio
```

2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── About.jsx
│   ├── Achievements.jsx # Programming achievements + certifications
│   ├── Contact.jsx
│   ├── Experience.jsx   # Education timeline
│   ├── Feedbacks.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Tech.jsx
│   ├── Works.jsx        # Projects section
│   ├── canvas/          # 3D components
│   │   ├── Ball.jsx
│   │   ├── Computers.jsx
│   │   ├── Earth.jsx
│   │   └── Stars.jsx
├── constants/           # Constants and project data
├── hoc/                 # Higher-order components
├── utils/               # Utility functions
├── assets/              # Images and icons
├── styles/              # Global and component styles
└── App.jsx              # Main app component
```

## Editing the content

All personal content (name, summary, skills, education, projects, certifications, achievements, contact details) lives in `src/constants/index.js`.

## Projects Included

1. **Personal Portfolio Website** - HTML5, CSS3, JavaScript
2. **Student Grade Calculator** - Python, File I/O, CLI
3. **Library Management System** - Python, SQLite, CRUD

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

This portfolio is optimized for deployment on:

- **GitHub Pages**
- **Vercel**
- **Netlify**
- Any static hosting platform

Update the `base` URL in `vite.config.js` if deploying to a subdirectory.

## Performance Optimizations

- Lazy loading of images and components
- Code splitting with Vite
- - Responsive asset loading based on device

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Author

**Allu Tirumala Venkatesh**

- GitHub: https://github.com/AlluTirumalaVenkatesh
- Email: allutirumalavenkatesh12@gmail.com
- Location: Kattamuru, Peddapuram, Andhra Pradesh

## License

This project is open source and available under the MIT License.
