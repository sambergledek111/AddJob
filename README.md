# AddJob - Job Search Platform

A modern, mobile-first job search platform built with React and Tailwind CSS, designed as a JobStreet clone for the Indonesian market.

## 🚀 Features

### Phase 1 & 2 (Completed)
- ✅ Professional folder structure
- ✅ Tailwind CSS configuration with brand color (#00AEEF)
- ✅ Poppins font integration
- ✅ Mobile-first CSS reset and typography
- ✅ Sticky blue header with search functionality
- ✅ Fixed bottom navigation with active page highlighting
- ✅ Responsive layout system

### Upcoming Phases
- 📋 Phase 3: "For You" Carousel and Suggested Jobs
- 🔍 Phase 4: Job search with filters (Remote/Full-time)
- 📊 Phase 5: Activity tabs (Applied/Saved)
- 👤 Phase 6: User profile and CV upload
- 🔐 Phase 7: Authentication system
- 💾 Phase 8: MySQL database and API integration

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Font**: Poppins (Google Fonts)

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🌐 Deployment to Hostinger

### Method 1: FTP Upload

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the contents of the `dist` folder to your Hostinger public_html directory via FTP

3. Configure `.htaccess` for React Router (create this file in public_html):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

### Method 2: Git Deployment (Recommended)

1. Initialize Git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Push to GitHub/GitLab

3. In Hostinger control panel:
   - Go to Git Version Control
   - Add your repository
   - Set branch to deploy
   - Configure build command: `npm install && npm run build`
   - Set deployment path to `public_html`

### Method 3: Using Hostinger's Node.js App

1. In Hostinger control panel, create a Node.js application
2. Upload your code
3. Set Node.js version to 18 or higher
4. Configure:
   - Entry point: `npm run build && npm run preview`
   - Or serve static files from `dist` folder

## 📁 Project Structure

```
addjob/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Header.jsx       # Sticky blue header with search
│   │       ├── BottomNav.jsx    # Bottom navigation
│   │       └── Layout.jsx       # Main layout wrapper
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── Loker.jsx           # Job listings
│   │   ├── Aktivitas.jsx       # Activities (Applied/Saved)
│   │   ├── Profil.jsx          # User profile
│   │   ├── Login.jsx           # Login page
│   │   └── Signup.jsx          # Signup page
│   ├── styles/
│   │   └── index.css           # Global styles and Tailwind
│   ├── App.jsx                 # Main app with routing
│   └── main.jsx                # Entry point
├── tailwind.config.js          # Tailwind configuration
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: `#00AEEF` (Cyan Blue)
- **Secondary**: `#1E293B` (Dark Gray)
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)

### Typography
- **Font Family**: Poppins
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- Cards with soft shadows
- Rounded corners (2xl default)
- Smooth transitions (200ms)
- Mobile-first responsive design

## 🔧 Configuration

### Environment Variables
Create a `.env` file for API configuration (Phase 8):
```env
VITE_API_URL=your_api_url_here
```

## 📱 Mobile Optimization

- Safe area insets for iOS devices
- Touch-friendly button sizes (minimum 44px)
- Smooth scrolling and transitions
- Optimized for screens 320px and up

## 🚧 Development Roadmap

### Current Status: Phase 2 Complete ✅

### Next Steps:
1. **Phase 3**: Build Home page carousel and job cards
2. **Phase 4**: Implement search and filtering
3. **Phase 5**: Create activity tracking system
4. **Phase 6**: Add profile management
5. **Phase 7**: Integrate authentication
6. **Phase 8**: Connect to MySQL database

## 📄 License

This project is for educational and portfolio purposes.

## 👨‍💻 Development Notes

- Mobile-first approach throughout
- Component-based architecture for scalability
- Accessibility features (ARIA labels, semantic HTML)
- Performance optimized (lazy loading, code splitting)
- SEO friendly structure

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 📞 Support

For questions about deployment to Hostinger, refer to:
- Hostinger Knowledge Base
- Vite Deployment Documentation
- React Router Documentation

---

**Built with ❤️ using React & Tailwind CSS**