# Professor's Insight

> Real-Time Quiz Analytics Platform for Educators



## 🎯 Overview

Professor's Insight is a comprehensive real-time quiz analytics platform designed for both educators and students. It provides dual-perspective insights into quiz performance, enabling educators to track class progress and individual student performance while empowering students to monitor their own learning journey. Built with cutting-edge technologies, it offers an intuitive interface for real-time performance tracking, detailed analytics, and data-driven decision making in educational settings.

**Live Demo:** [professor-s-insight.vercel.app](https://professor-s-insight.vercel.app)

## ✨ Features

### For Educators
- 📊 **Real-Time Analytics Dashboard** - Monitor class-wide quiz performance as it happens
- 👥 **Student Performance Tracking** - Track individual and group progress over time
- 📈 **Detailed Performance Metrics** - Analyze quiz results, identify trends, and struggling students
- 📋 **Quiz Management** - Create, manage, and distribute quizzes seamlessly
- 🎯 **Data-Driven Insights** - Make informed decisions about curriculum and intervention strategies

### For Students
- 📊 **Personal Analytics** - View your own quiz performance and progress
- 📈 **Progress Tracking** - Monitor improvement over time with detailed metrics
- 🎯 **Performance Insights** - Understand strengths and areas for improvement
- 📝 **Quiz History** - Access past quiz results and review answers
- 🔍 **Self-Assessment Tools** - Identify learning gaps and track growth

### Platform Features
- 🔒 **Secure Authentication** - Protected access with Supabase Auth for both roles
- 📱 **Responsive Design** - Seamless experience across all devices
- ⚡ **Real-Time Updates** - Live data synchronization for instant feedback
- 🎨 **Intuitive Interface** - Clean, modern UI built with shadcn/ui components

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

Alternatively, use the Vercel CLI or import the project directly in the Vercel dashboard.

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

## 📝 Development

You can continue development through:

- **GitHub Codespaces:** Click "Code" → "Codespaces" → "New codespace"
- **Local IDE:** Clone and develop with your preferred editor
- **Direct GitHub Editing:** Edit files directly in the GitHub interface

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Nikhil Chittaboina**

- GitHub: [@nikhil-chittaboina](https://github.com/nikhil-chittaboina)
- Project Link: [https://github.com/nikhil-chittaboina/professor-s-insight](https://github.com/nikhil-chittaboina/professor-s-insight)

## 🙏 Acknowledgments

- UI components from [shadcn/ui](https://ui.shadcn.com)
- Backend powered by [Supabase](https://supabase.com)
- Deployed on [Vercel](https://vercel.com)

## 📞 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/nikhil-chittaboina/professor-s-insight/issues) on GitHub.

---

⭐ If you find this project useful, please consider giving it a star on GitHub!
