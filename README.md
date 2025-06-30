# Harshul Shah Portfolio

A modern, responsive portfolio website built with React and Vite, featuring an interactive modal interface and sleek design.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 and Vite for fast development and optimized builds
- **Interactive Modal Interface**: Features a professional modal overlay system
- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Smooth Animations**: CSS transitions and backdrop blur effects
- **Local Storage Integration**: User preferences are remembered across sessions
- **Netlify Ready**: Configured for seamless deployment on Netlify

## 🛠️ Technologies Used

- **Frontend**: React, JavaScript ES6+, CSS3
- **Build Tool**: Vite
- **Deployment**: Netlify
- **Package Manager**: npm

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/harshul-shah-portfolio.git
cd harshul-shah-portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## 🌐 Deployment

### Netlify Deployment

1. **Automatic Deployment** (Recommended):
   - Connect your GitHub repository to Netlify
   - Netlify will automatically detect the build settings from `netlify.toml`
   - Your site will be deployed automatically on every push to main branch

2. **Manual Deployment**:
   ```bash
   npm run build
   # Upload the 'dist' folder to Netlify
   ```

### Build Configuration

The project includes a `netlify.toml` file with optimized settings:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing support
- Node.js version: 18

## 📁 Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Application styles
├── main.jsx         # React application entry point
└── index.css        # Global styles

public/
├── index.html       # HTML template

config/
├── vite.config.js   # Vite configuration
├── netlify.toml     # Netlify deployment settings
└── package.json     # Project dependencies and scripts
```

## 🎨 Customization

### Styling

- Colors and design tokens are defined in `src/App.css`
- The component uses CSS custom properties for easy theming
- Responsive breakpoints: 768px (tablet), 480px (mobile)

### Content

- Portfolio content can be modified in the `src/App.jsx` file
- Update the skills, projects, and personal information sections
- Modal content and behavior can be customized

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Harshul Shah**

- Portfolio: [Your Portfolio URL]
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

Built with ❤️ using React and Vite
