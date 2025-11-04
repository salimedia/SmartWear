# SmartWear Scanner 📱👕

AI-Powered Fabric Analysis & Digital Wardrobe Management

![Mobile-First PWA](https://img.shields.io/badge/Mobile-First-14B8A6?style=for-the-badge)
![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase)

## 🌟 Features

### AI-Powered Fabric Analysis
- **Smart Scanning**: Use your camera or upload images to analyze fabric composition
- **Google Gemini Vision AI**: Advanced computer vision for accurate fabric identification
- **Comprehensive Analysis**: Get detailed information about:
  - Fabric type and composition
  - Quality scoring (1-10 scale)
  - Brand recognition
  - Price estimation
  - Care instructions
  - Durability and comfort ratings
  - Chemical treatments

### Digital Wardrobe Management
- **Personal Collection**: Build and organize your digital wardrobe
- **Scan History**: Track all your fabric analyses
- **Quick Access**: Find care instructions instantly
- **Quality Tracking**: Monitor your clothing quality over time

### Multi-Language Support
- **English & Arabic**: Full RTL (Right-to-Left) support
- **i18next Integration**: Easy language switching
- **Localized UI**: All content translated

### Mobile-First Design
- **PWA Optimized**: Install as a mobile app
- **Responsive**: Perfect 375px mobile layout
- **Touch-Optimized**: Smooth gestures and interactions
- **Camera Integration**: Native camera access with WebRTC

## 🏗️ Technology Stack

### Frontend
- **React 19** with TypeScript
- **Vite 7.0.3** for lightning-fast builds
- **TailwindCSS 3.4.17** for modern styling
- **React Router DOM 7.6.3** for navigation
- **i18next** for internationalization

### Backend & Services
- **Supabase** for:
  - PostgreSQL database
  - Authentication (JWT)
  - Real-time subscriptions
  - File storage
  - Edge Functions (Deno)
- **Google Gemini Vision API** for AI analysis

### Mobile Features
- **WebRTC Camera API**
- **PWA Capabilities**
- **Service Workers** (coming soon)
- **Offline Support** (coming soon)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SmartWear
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Set up the database**

   Run the migration in your Supabase SQL editor:
   ```bash
   # Copy contents of supabase/migrations/20250101000000_initial_schema.sql
   # and run in Supabase SQL Editor
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📱 Usage

### Scanning Fabric

1. **Open the app** and tap the camera icon
2. **Choose scan mode**:
   - 📷 **Camera**: Take a photo directly
   - 🖼️ **Gallery**: Upload from your device
3. **Capture the fabric** with good lighting
4. **Analyze**: AI processes the image
5. **Review results**: See detailed fabric analysis
6. **Save to wardrobe**: Store for future reference

### Managing Your Wardrobe

- **View All Items**: Browse your scanned fabrics
- **Quick Stats**: Quality scores and details at a glance
- **Search & Filter**: Find specific items quickly
- **Care Instructions**: Access washing/drying guidelines

### Account Management

- **Sign Up**: Create your account
- **Sign In**: Access your wardrobe across devices
- **Profile**: Change language and settings
- **Sign Out**: Secure logout

## 🎨 Design System

### Colors
- **Primary**: Teal gradient (#14B8A6 to #0891B2)
- **Secondary**: Blue (#3B82F6)
- **Background**: Light gray (#F9FAFB)
- **Text**: Dark gray (#111827)

### Typography
- System fonts optimized for mobile
- Clear hierarchy with responsive sizes
- Arabic font support

### Components
- **Cards**: Rounded corners with hover effects
- **Buttons**: Gradient backgrounds with animations
- **Navigation**: Fixed bottom bar with floating scan button
- **Forms**: Clean inputs with focus states

## 📂 Project Structure

```
SmartWear/
├── src/
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   ├── base/              # Reusable UI components
│   │   └── fabric/            # Fabric analysis components
│   ├── pages/
│   │   ├── home/              # Home dashboard
│   │   ├── scan/              # Scanning interface
│   │   ├── wardrobe/          # Wardrobe management
│   │   ├── auth/              # Login/register
│   │   ├── history/           # Scan history
│   │   └── profile/           # User profile
│   ├── router/                # React Router config
│   ├── i18n/                  # Translations (EN/AR)
│   ├── lib/                   # Utilities and API
│   └── types/                 # TypeScript types
├── supabase/
│   ├── functions/             # Edge Functions
│   └── migrations/            # Database migrations
└── public/                    # Static assets
```

## 🔒 Security

### Authentication
- Supabase Auth with JWT tokens
- Secure session management
- Password hashing with bcrypt

### Row Level Security (RLS)
- Users can only access their own data
- Public read access for care tips
- Secure API endpoints

### API Security
- Environment variable protection
- Rate limiting (Supabase built-in)
- CORS configuration

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Environment Variables
Make sure to set all environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_GEMINI_API_KEY`

## 📊 Database Schema

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for detailed information about:
- Table structures
- Relationships
- Indexes
- RLS policies
- Migration instructions

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Code Style
- TypeScript strict mode
- Component-based architecture
- Functional components with hooks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Google Gemini AI** for fabric analysis
- **Supabase** for backend infrastructure
- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS
- **i18next** for internationalization

## 🎯 Roadmap

### Version 1.0 (Current)
- ✅ AI fabric analysis
- ✅ Digital wardrobe
- ✅ Multi-language support
- ✅ Mobile-first PWA

### Version 1.1 (Planned)
- [ ] Offline mode with service workers
- [ ] QR code scanning
- [ ] Social sharing features
- [ ] Outfit planning

### Version 2.0 (Future)
- [ ] AR fabric overlay
- [ ] E-commerce integration
- [ ] Sustainability scoring
- [ ] Community features

---

**Made with ❤️ for fashion enthusiasts and fabric lovers**
