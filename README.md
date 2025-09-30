# AYUSH-ICD11 FHIR Integration Platform

![AYUSH-ICD11](./public/preview.png)

A comprehensive React application for integrating AYUSH (Ayurveda, Yoga, Unani, Siddha, and Homeopathy) with ICD-11 using FHIR standards. Built with modern web technologies and featuring a sleek dark glassmorphism theme.

## 🌟 Features

### 🏠 Dashboard
- Animated statistics with real-time updates
- Activity monitoring and alerts
- System status indicators
- Quick action cards
- Performance metrics

### 🔍 Code Search
- Advanced search with auto-complete
- Smart filtering system
- Multi-system code support
  - NAMASTE codes
  - ICD-11 TM2
  - Biomedicine codes
- Real-time results
- Copy and share functionality

### 📝 Diagnosis Entry
- Structured diagnosis input
- FHIR-compliant data format
- Cross-reference validation
- Auto-save functionality
- Draft management

### 🔄 Translation
- Cross-system code mapping
- Accuracy indicators
- Batch translation support
- Historical tracking
- Validation checks

### � Medicine Suggestions
- Intelligent recommendations
- Traditional medicine support
- Integration with modern systems
- Safety checks
- Dosage guidelines

### 📊 Analytics
- Interactive visualizations
- Trend analysis
- Usage statistics
- Performance metrics
- Custom reporting

### 📦 FHIR Bundles
- Resource management
- Validation tools
- Export capabilities
- Version control
- Compliance checking

### ⚙️ Settings
- User preferences
- System configuration
- Integration settings
- Notification controls
- Theme customization

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or later
- npm 7.x or later

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/AYUSH-ICD11.git
cd AYUSH-ICD11
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## �️ Tech Stack

- **Frontend Framework:** React with Vite
- **Styling:** TailwindCSS
- **Icons:** Lucide React
- **State Management:** React Context
- **Routing:** React Router
- **Data Visualization:** Recharts
- **Code Quality:** ESLint + Prettier

## 📖 Project Structure

\`\`\`
src/
├── components/    # Reusable UI components
├── pages/         # Main application pages
├── data/         # Mock data and constants
├── hooks/        # Custom React hooks
├── utils/        # Utility functions
├── styles/       # Global styles
└── App.jsx       # Root component
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ✨ Acknowledgments

- ICD-11 Implementation Guide
- FHIR Standards Documentation
- AYUSH Ministry Guidelines
- React and Vite Communities
- Drag-and-drop upload
- Real-time validation
- JSON syntax highlighting
- Resource breakdown
- Compliance checking

### ⚙️ Settings
- Profile management
- Security configuration
- API endpoints
- Data source management
- Audit logs

## 🚀 Tech Stack

- **Frontend**: React 19+ with Vite
- **Styling**: Tailwind CSS with custom glassmorphism utilities
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API with mock data
- **Forms**: React Hook Form with validation
- **Charts**: Recharts for analytics
- **Animations**: Framer Motion for enhanced UX

## 🎨 Design System

### Color Palette (Dark Theme)
- **Primary Background**: `#0a0a0f` (deep dark blue-black)
- **Secondary Background**: `#1a1a2e` (dark navy)
- **Accent Primary**: `#00d9ff` (cyan)
- **Accent Secondary**: `#a855f7` (purple)
- **Success**: `#10b981` (emerald)
- **Warning**: `#f59e0b` (amber)
- **Error**: `#ef4444` (red)

### Glassmorphism Effects
- Backdrop blur: 12-16px
- Background: `rgba(255, 255, 255, 0.05)`
- Border: `1px solid rgba(255, 255, 255, 0.1)`
- Box shadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`

## 📊 Mock Data

The application includes comprehensive mock data:
- **50+ NAMASTE codes** covering Ayurveda, Siddha, and Unani systems
- **30+ ICD-11 codes** for TM2 and Biomedicine
- **20+ patient records** with realistic data
- **40+ medicine suggestions** with evidence levels
- **Analytics data** with trends and metrics
- **FHIR bundles** with validation examples

## 🛠️ Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd ignite-x

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Usage

1. **Start the application**: The app opens to the Dashboard showing key metrics
2. **Search codes**: Use the Code Search page to find and filter medical codes
3. **Record diagnoses**: Enter patient diagnoses with dual-coding support
4. **Translate codes**: Convert between different coding systems
5. **Get medicine suggestions**: Receive AI-powered treatment recommendations
6. **View analytics**: Analyze diagnosis trends and system performance
7. **Manage FHIR**: Upload and validate FHIR bundle resources
8. **Configure settings**: Customize system preferences and integrations

## 🎥 Demo Features

All features are fully functional with mock data for demonstration:
- Interactive charts and visualizations
- Real-time search and filtering
- Smooth animations and transitions
- Responsive design across devices
- Glassmorphism visual effects
- Toast notifications and feedback
- Loading states and error handling

## 🌟 Key Components

- **Navigation**: Fixed glassmorphism navbar with active indicators
- **GlassCard**: Reusable card component with hover effects
- **StatCard**: Animated statistics with counter effects
- **AutoCompleteSearch**: Advanced search with keyboard navigation
- **CodeBadge**: Color-coded badges for different systems

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components for routing
├── data/               # Mock data and constants
├── styles/             # CSS and styling utilities
└── utils/              # Helper functions and utilities
```

## 🔧 Configuration

The application is configured for:
- **Dark theme** as default
- **Glassmorphism effects** throughout the UI
- **Mock data integration** for demo purposes
- **Responsive breakpoints** for all devices
- **Accessibility features** with proper ARIA labels

## 📖 API Integration (Future)

The app is designed to integrate with:
- **NAMASTE Database** for traditional medicine codes
- **WHO ICD-11 API** for international classifications
- **FHIR Server** for healthcare data exchange
- **ABHA System** for patient identification

## 🤝 Contributing

This is a demo application built for showcasing AYUSH-ICD11 integration capabilities. The focus is on UI/UX design and user experience with comprehensive mock data.

## 📄 License

This project is for demonstration purposes and showcases modern healthcare integration technologies.

---

**Built with ❤️ for modern healthcare integration**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
