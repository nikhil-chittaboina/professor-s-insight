# Professor's Insight

> Real-Time Quiz Analytics Platform for Educators

[![Deployment Status](https://img.shields.io/badge/deployment-active-brightgreen)](https://professor-s-insight.vercel.app)

[![TypeScript](https://img.shields.io/badge/TypeScript-94.9%25-blue)](https://www.typescriptlang.org/)

## 🎯 Overview

Professor's Insight is a modern web application designed to provide educators with real-time analytics and insights for quiz and assessment activities. Built with cutting-edge technologies, it offers an intuitive interface for tracking student performance, analyzing quiz results, and making data-driven decisions in educational settings.

**Live Demo:** [professor-s-insight.vercel.app](https://professor-s-insight.vercel.app)

## ✨ Features

- 📊 **Real-Time Analytics** - Monitor quiz performance as it happens
- 🎓 **Instructor Dashboard** - Comprehensive overview of student progress
- 📈 **Performance Metrics** - Detailed insights into quiz results and trends
- 🔒 **Secure Authentication** - Protected access with Supabase Auth
- 📱 **Responsive Design** - Seamless experience across all devices
- ⚡ **Fast & Efficient** - Built with modern performance optimizations

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Backend/Database:** Supabase (PostgreSQL)
- **Deployment:** Vercel
- **Package Manager:** Bun

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- Bun (optional, for faster installation) - [Install Bun](https://bun.sh)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nikhil-chittaboina/professor-s-insight.git
   cd professor-s-insight
   ```

2. **Install dependencies**
   ```bash
   # Using npm
   npm install
   
   # Or using Bun (faster)
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase**
   
   The project includes Supabase migrations. Initialize your database:
   ```bash
   # If you have Supabase CLI installed
   supabase db reset
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
professor-s-insight/
├── public/              # Static assets
├── src/                 # Source code
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── lib/             # Utility functions and configurations
│   └── hooks/           # Custom React hooks
├── supabase/            # Supabase configurations and migrations
├── .env                 # Environment variables (not committed)
├── vite.config.ts       # Vite configuration
├── tailwind.config.ts   # Tailwind CSS configuration
└── package.json         # Project dependencies
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌐 Deployment

### Deploy to Vercel

This project is configured for seamless deployment on Vercel:

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your environment variables in Vercel project settings
4. Deploy!

Alternatively, click the button below:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/nikhil-chittaboina/professor-s-insight)

### Custom Domain

You can connect a custom domain through Vercel's dashboard under Project Settings → Domains.

## 🔐 Authentication & Security

This application uses Supabase Authentication for secure user management. Row-level security (RLS) policies are implemented to ensure data privacy and access control.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Development with Lovable

This project was built with [Lovable](https://lovable.dev), an AI-powered development platform. You can continue development through:

- **Lovable IDE:** Visit the project directly in Lovable for AI-assisted development
- **GitHub Codespaces:** Click "Code" → "Codespaces" → "New codespace"
- **Local IDE:** Clone and develop with your preferred editor

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Nikhil Chittaboina**

- GitHub: [@nikhil-chittaboina](https://github.com/nikhil-chittaboina)
- Project Link: [https://github.com/nikhil-chittaboina/professor-s-insight](https://github.com/nikhil-chittaboina/professor-s-insight)

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Backend powered by [Supabase](https://supabase.com)
- Deployed on [Vercel](https://vercel.com)

## 📞 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/nikhil-chittaboina/professor-s-insight/issues) on GitHub.

---

⭐ If you find this project useful, please consider giving it a star on GitHub!
