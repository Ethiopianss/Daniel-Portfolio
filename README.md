# Personal Portfolio of Dani
A modern, responsive personal portfolio website built with React and TailwindCSS.

## Features

- 📱 Fully responsive design
- ⚡ Fast and lightweight
- 🎨 Modern UI with TailwindCSS
- 📧 Contact form
- 🚀 Easy to deploy

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Customization

### Personal Information
Update the following files with your personal information:
- `src/components/Hero.js` - Your name and title
- `src/components/About.js` - Your bio and skills
- `src/components/Projects.js` - Your projects
- `src/components/Contact.js` - Your contact information
- `public/index.html` - Page title and meta description

### Styling
- Colors and styling can be customized in `tailwind.config.js`
- Additional custom styles can be added to `src/index.css`

## Deployment

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect your GitHub repository to Netlify for automatic deployments

### Vercel
This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will be deployed automatically. The `vercel.json` file in the root of the project contains the necessary configuration.

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
```json
"homepage": "https://yourusername.github.io/your-repo-name",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```
3. Run: `npm run deploy`

## Built With

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Create React App](https://create-react-app.dev/) - React application boilerplate

## License

This project is open source and available under the [MIT License](LICENSE).