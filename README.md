# ⏰ TimeTracker24

> A beautiful, minimalist time tracking application that helps you visualize how you spend your 24 hours each day.

## 🌟 Overview

TimeTracker24 is a modern web application designed to help you track and analyze your daily activities. With an intuitive interface and powerful analytics, you can gain insights into how you spend your time across different categories like Work, Exercise, Study, and more.

## 🔗 Links

- **Live Demo**: [Coming Soon](#)
- **GitHub Repository**: [Coming Soon](#)
- **Video Walkthrough**: [Coming Soon](#)

## ✨ Features

### Core Functionality
- ✅ **Daily Activity Tracking** - Log activities with name, category, and duration
- 📅 **Date Selection** - Track activities for any date
- ⏱️ **Smart Time Management** - Automatically calculates remaining time in your 24-hour day
- 🔒 **Activity Validation** - Ensures total time doesn't exceed 1440 minutes (24 hours)
- ✏️ **Full CRUD Operations** - Create, read, update, and delete activities seamlessly

### Analytics & Insights
- 📊 **Interactive Charts** - Beautiful pie charts and bar graphs powered by Recharts
- 📈 **Category Breakdown** - See time distribution across different activity categories
- 🎯 **Smart Analysis Button** - Unlocks when you've tracked a full 24 hours
- 💡 **Visual Summaries** - Quick stats showing total hours, activity count, and categories

### User Experience
- 🎨 **Beautiful UI** - Modern, minimalist design with smooth animations
- 🌈 **Custom Color Palette** - Ocean, forest, and sunset color themes
- 🔐 **Secure Authentication** - Google OAuth integration via Mocha authentication
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Fast Performance** - Built on Cloudflare's edge network
- 🎭 **Category Icons** - Visual icons for each activity category
- 🖼️ **AI-Generated Assets** - Custom logo and empty state illustrations

### Activity Categories
- 💼 Work
- 🏋️ Exercise
- 📚 Study
- 💝 Personal
- 😴 Sleep
- 🍽️ Meals
- 🎬 Entertainment
- ➕ Other

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Recharts** - Interactive data visualization
- **Lucide React** - Beautiful icon library
- **Google Fonts** - Inter & Lexend typography

### Backend
- **Cloudflare Workers** - Serverless edge computing
- **Hono** - Fast web framework for Workers
- **Cloudflare D1** - SQLite-based database
- **Zod** - Schema validation

### Authentication & Security
- **Mocha Authentication** - Built-in OAuth with Google
- **Session Management** - Secure user sessions
- **API Protection** - Authenticated endpoints

### Development
- **ESLint** - Code quality
- **TypeScript Compiler** - Type checking
- **Git** - Version control

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- A Mocha account (authentication is handled by Mocha)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd timetracker24
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup

The database schema is automatically managed through migrations. The app uses Cloudflare D1 (SQLite) with the following structure:

**Activities Table:**
- `id` - Primary key (auto-increment)
- `user_id` - User identifier
- `name` - Activity name (max 200 characters)
- `category` - Activity category
- `duration_minutes` - Duration in minutes
- `activity_date` - Date of activity
- `created_at` - Timestamp
- `updated_at` - Timestamp

Migrations are stored in the database and automatically applied when the app runs.

### 4. Local Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Authentication Setup

This app uses Mocha's built-in authentication system, which provides:
- Google OAuth integration
- Automatic session management
- Secure user data storage
- Profile information access

**No additional configuration required** - authentication is handled automatically by the Mocha platform.

## 🎯 Usage

### Tracking Activities

1. **Select a Date** - Use the date picker in the dashboard
2. **Add Activity** - Click "Add Activity" button
3. **Fill Details** - Enter activity name, select category, and set duration
4. **Submit** - Activity is saved and time is calculated

### Viewing Analytics

1. **Complete Your Day** - Track activities totaling 1440 minutes (24 hours)
2. **Click Analyze** - The "Analyse Day" button activates when the day is complete
3. **View Insights** - See charts, category breakdowns, and statistics

### Managing Activities

- **Edit** - Click the edit icon on any activity card
- **Delete** - Click the trash icon to remove an activity
- **Update** - Modify name, category, or duration as needed

## 📸 Screenshots

> Screenshots coming soon

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Analytics
![Analytics](screenshots/analytics.png)

### Mobile View
![Mobile](screenshots/mobile.png)

## 🚀 Deployment

### Mocha Platform (Recommended)

This app is designed to run on the Mocha platform, which handles:
- Cloudflare Workers deployment
- D1 database provisioning
- Authentication configuration
- Edge caching and CDN
- SSL certificates

Simply deploy through the Mocha dashboard - no additional configuration needed.

### ⚠️ Why Not GitHub Pages?

**This app cannot be deployed to GitHub Pages** because it requires:

1. **Server-Side API** - The app has a Cloudflare Workers backend with Hono that handles API requests
2. **Database** - Uses Cloudflare D1 (SQLite) for storing activities
3. **Authentication** - Mocha's authentication system with Google OAuth
4. **Dynamic Server Logic** - CRUD operations, data validation, and user session management

GitHub Pages only supports static sites (HTML, CSS, JS) with no server-side functionality.

### Alternative Deployment Options

While GitHub Pages won't work, you could theoretically deploy this app to other platforms, but you'd need to:

**For Static Hosting (Won't Work)**
- ❌ GitHub Pages
- ❌ Netlify (static only)
- ❌ Vercel (would need separate backend)

**For Full-Stack Hosting (Requires Modifications)**
- ⚠️ Vercel - Requires rewriting backend to Vercel Serverless Functions
- ⚠️ Netlify Functions - Requires rewriting backend and separate database
- ⚠️ Railway/Render - Requires Node.js server and PostgreSQL/MongoDB database
- ⚠️ AWS Amplify - Requires AWS Lambda, API Gateway, and DynamoDB

All these alternatives would require significant code changes to:
- Replace Cloudflare Workers with platform-specific serverless functions
- Replace Cloudflare D1 with a different database
- Replace Mocha authentication with custom OAuth implementation

**Recommendation**: Use the Mocha platform for deployment as the app is specifically designed for it.

## 🔮 Future Improvements

### Planned Features
- [ ] **Weekly & Monthly Views** - Track trends over longer periods
- [ ] **Goals & Targets** - Set time goals for different categories
- [ ] **Activity Templates** - Quickly add common activities
- [ ] **Data Export** - Export your data as CSV or JSON
- [ ] **Time Comparisons** - Compare different days/weeks
- [ ] **Productivity Metrics** - Calculate productivity scores
- [ ] **Custom Categories** - Create your own activity categories
- [ ] **Activity Suggestions** - AI-powered activity recommendations
- [ ] **Dark Mode** - Toggle between light and dark themes
- [ ] **Notifications** - Reminders to log activities
- [ ] **Calendar Integration** - Sync with Google Calendar
- [ ] **Team Features** - Share insights with team members
- [ ] **Habit Tracking** - Track recurring activities and habits
- [ ] **Time Blocking** - Plan your day in advance
- [ ] **Reports Generation** - Generate PDF reports of your time usage

### Technical Improvements
- [ ] **Offline Support** - PWA with offline capabilities
- [ ] **Real-time Sync** - Live updates across devices
- [ ] **Performance Optimization** - Code splitting and lazy loading
- [ ] **Accessibility** - WCAG 2.1 AA compliance
- [ ] **Internationalization** - Multi-language support
- [ ] **Advanced Analytics** - Machine learning insights
- [ ] **API Access** - RESTful API for third-party integrations
- [ ] **Webhooks** - Event notifications for external systems

## 📝 License

This project is part of the Mocha platform ecosystem.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using Mocha

---

**Note**: This project uses Mocha's authentication system and Cloudflare infrastructure. No separate Firebase, AWS, or other cloud service setup is required.
