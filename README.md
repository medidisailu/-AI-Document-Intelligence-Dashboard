
# AI Document Intelligence Dashboard

A modern, responsive web application for intelligent document processing and analysis. Built with React, TypeScript, and cutting-edge UI libraries to provide a seamless experience for managing, viewing, and interacting with documents through AI-powered features.

## 🚀 Live Demo

Experience the application live: [https://ai-document-intelligence-dashboard.vercel.app/](https://ai-document-intelligence-dashboard.vercel.app/)

## ✨ Features

- **Document Upload & Processing**: Securely upload documents with intelligent processing capabilities
- **Interactive Dashboard**: Comprehensive overview of your document library with analytics and insights
- **Advanced Document Viewer**: High-quality document rendering with zoom, search, and annotation features
- **AI-Powered Chat**: Conversational interface for querying and analyzing document content
- **Document Management**: Organize, categorize, and manage your document collection efficiently
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme Support**: Customizable interface with theme switching
- **Real-time Notifications**: Stay updated with document processing status and alerts

## 🚀 Quick Start

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/ai-document-intelligence-dashboard.git
cd ai-document-intelligence-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🛠️ Tech Stack

### Frontend Framework
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript for better developer experience
- **Vite** - Fast build tool and development server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible, unstyled UI primitives
- **Material UI** - Comprehensive component library
- **Lucide React** - Beautiful icon library
- **Motion** - Animation library for smooth interactions

### Key Libraries
- **React Router** - Client-side routing
- **React Hook Form** - Performant forms with easy validation
- **React PDF** - PDF rendering and manipulation
- **Recharts** - Data visualization components
- **React DnD** - Drag and drop functionality
- **Date-fns** - Modern JavaScript date utility library

## 📁 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components (buttons, inputs, etc.)
│   │   ├── figma/          # Figma-specific components
│   │   └── DashboardSkeleton.tsx
│   ├── pages/              # Page components
│   │   ├── Landing.tsx     # Landing/Home page
│   │   ├── Upload.tsx      # Document upload page
│   │   ├── Dashboard.tsx   # Main dashboard
│   │   ├── Documents.tsx   # Document list page
│   │   ├── DocumentViewer.tsx # Individual document view
│   │   ├── Chat.tsx        # AI chat interface
│   │   └── Settings.tsx    # Application settings
│   ├── routes.ts           # Application routing configuration
│   └── App.tsx             # Main application component
├── imports/                # Design system imports
├── styles/                 # Global styles and themes
└── main.tsx               # Application entry point
```

## 🎯 Usage

### Document Upload
1. Navigate to the Upload page
2. Drag and drop files or click to browse
3. Wait for AI processing to complete
4. View processing results and insights

### Document Analysis
1. Access documents from the Dashboard or Documents page
2. Use the Document Viewer for detailed examination
3. Engage with AI Chat for content analysis and queries

### Chat Interface
- Ask questions about document content
- Request summaries and key insights
- Get AI-powered recommendations

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Maintain consistent code style with ESLint
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies and best practices
- Inspired by the need for intelligent document management solutions
- Thanks to the open-source community for amazing tools and libraries

---

**Made with ❤️ for document intelligence and productivity**
  