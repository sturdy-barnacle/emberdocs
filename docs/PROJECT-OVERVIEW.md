# EmberDocs - Complete Documentation Package

A comprehensive documentation system built with Docusaurus, featuring multi-version support, API documentation, and interactive examples.

## 📋 Overview

EmberDocs is a modern documentation platform designed to provide clear, versioned, and searchable documentation for the Ember framework. Built on Docusaurus 3, it offers a seamless experience for both documentation writers and readers.

## ✨ Features

- **Version Management**: Support for multiple documentation versions with easy switching
- **API Documentation**: Auto-generated API docs with TypeScript support
- **Interactive Examples**: Live code examples and interactive components
- **Full-text Search**: Powered by Algolia DocSearch
- **Dark Mode**: Built-in dark mode support
- **Responsive Design**: Mobile-friendly and accessible
- **MDX Support**: Write documentation with React components
- **Internationalization**: Ready for multi-language support

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/emberdocs.git
cd emberdocs

# Install dependencies
npm install

# Start development server
npm start
```

The site will be available at `http://localhost:3000`

## 📁 Project Structure

```
emberdocs/
├── docs/                   # Documentation content
│   ├── getting-started/   # Getting started guides
│   ├── guides/            # Tutorial guides
│   ├── api/               # API documentation
│   └── advanced/          # Advanced topics
├── blog/                  # Blog posts
├── src/
│   ├── components/        # React components
│   ├── css/              # Custom CSS
│   └── pages/            # Custom pages
├── static/               # Static assets
├── versioned_docs/       # Versioned documentation
├── versioned_sidebars/   # Versioned sidebars
└── docusaurus.config.js  # Docusaurus configuration
```

## 📝 Writing Documentation

### Creating a New Document

1. Create a new `.md` or `.mdx` file in the `docs/` directory
2. Add frontmatter at the top:

```markdown
---
id: my-doc
title: My Document
sidebar_label: My Doc
---

# Content starts here
```

### Adding Code Examples

```markdown
\`\`\`javascript
// Your code here
const example = "Hello, EmberDocs!";
\`\`\`
```

### Using MDX Components

```mdx
import CustomComponent from '@site/src/components/CustomComponent';

<CustomComponent prop="value" />
```

## 🔧 Configuration

### Main Configuration

Edit `docusaurus.config.js` to customize:
- Site metadata
- Theme configuration
- Plugin settings
- Navbar and footer
- Search integration

### Sidebar Configuration

Modify `sidebars.js` to organize your documentation structure.

## 📚 Version Management

### Creating a New Version

```bash
npm run docusaurus docs:version 1.0.0
```

This creates a snapshot of the current docs as version 1.0.0.

### Managing Versions

- Current docs in `docs/` represent the "next" version
- Released versions are in `versioned_docs/version-X.Y.Z/`
- Version configuration in `versions.json`

## 🎨 Customization

### Styling

- Global styles: `src/css/custom.css`
- Theme colors and CSS variables can be customized
- Support for light and dark modes

### Components

Create custom React components in `src/components/` and use them in MDX files.

## 🔍 Search

### Setting up Algolia DocSearch

1. Apply for DocSearch at https://docsearch.algolia.com/
2. Add your API key to `docusaurus.config.js`:

```javascript
themeConfig: {
  algolia: {
    apiKey: 'YOUR_API_KEY',
    indexName: 'YOUR_INDEX_NAME',
    appId: 'YOUR_APP_ID',
  },
}
```

## 🚢 Deployment

### Building for Production

```bash
npm run build
```

Generates static content in the `build/` directory.

### Deployment Options

- **GitHub Pages**: `npm run deploy`
- **Netlify**: Connect your repository and set build command to `npm run build`
- **Vercel**: Import your repository and deploy
- **Custom Server**: Serve the `build/` directory

## 🧪 Testing

```bash
# Serve production build locally
npm run serve

# Check for broken links
npm run check-links
```

## 📦 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Serve production build
- `npm run clear` - Clear cache
- `npm run deploy` - Deploy to GitHub Pages
- `npm run write-translations` - Extract translations
- `npm run write-heading-ids` - Add heading IDs

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### Documentation Guidelines

- Use clear, concise language
- Include code examples
- Add screenshots where helpful
- Follow the existing structure
- Test your changes locally

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Documentation**: https://emberdocs.dev
- **Issues**: https://github.com/your-org/emberdocs/issues
- **Discussions**: https://github.com/your-org/emberdocs/discussions
- **Discord**: Join our community server

## 🙏 Acknowledgments

- Built with [Docusaurus](https://docusaurus.io/)
- Inspired by the Ember.js community
- Search powered by [Algolia](https://www.algolia.com/)

## 🗺️ Roadmap

- [ ] Enhanced API documentation generator
- [ ] Interactive playground
- [ ] Video tutorials integration
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Documentation analytics

---

**Made with ❤️ by the Ember community**