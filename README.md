# Campus Emergency Alert System (CEAS)

A comprehensive campus-wide emergency alert application that enables students and staff to report crimes, send emergency alerts (SOS), and maintain records of campus incidents. The system provides real-time notifications and analytics for campus security personnel.

## 🚀 Features

### Authentication
- **Multi-step Sign Up**: Streamlined 3-step registration process
  - Step 1: Basic Information (Name, Email, Phone, Password)
  - Step 2: Campus Details (Faculty, Department, Registration Number, Location)
  - Step 3: Emergency Contact Information
- **Secure Sign In**: Email and password authentication with JWT tokens
- **Role-based Access**: Automatic routing based on user role (Admin/User)

### User Features
- **Dashboard**: Personalized overview with quick access to key features
- **Crime Reporting**: Submit detailed crime reports with evidence uploads
- **SOS Alerts**: One-tap emergency alert system with location tracking
- **Profile Management**: View and update personal information
- **Activity History**: Track your reports and SOS alerts

### Admin Features
- **Admin Dashboard**: Comprehensive analytics and statistics
- **User Management**: Search, view, and manage user accounts
- **Report Management**: Review, update status, and add notes to crime reports
- **SOS Management**: Real-time SOS alert monitoring and resolution tracking
- **Analytics**: Detailed insights into reports, alerts, and campus activity

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **State Management**: React Context API
- **Real-time**: Socket.io Client (for SOS alerts)

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io
- **Security**: bcrypt for password hashing

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm
- MongoDB (local or MongoDB Atlas)
- Backend server running on port 5000

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd b_d8bXeiyzLpP
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
b_d8bXeiyzLpP/
├── app/                      # Next.js App Router pages
│   ├── signin/              # Sign in page
│   ├── signup/              # Sign up page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── signin/              # Sign in components
│   ├── signup/              # Sign up components
│   └── ui/                  # Shadcn/ui components
├── lib/                     # Utility functions
├── hooks/                   # Custom React hooks
├── public/                  # Static assets
├── styles/                  # Additional styles
├── app-information.md       # Technical specification
└── POSTMAN_TESTING_GUIDE.md # API testing guide
```

## 🔌 Backend Integration

The frontend connects to the backend API running on `http://localhost:5000`. All API calls are made using the Fetch API with proper error handling and authentication.

### API Base URL Configuration

The API base URL can be configured via environment variable:
- Default: `http://localhost:5000`
- Environment Variable: `NEXT_PUBLIC_API_BASE_URL`

### Authentication Flow

1. User signs up/logs in through the frontend
2. Backend returns JWT token and user data
3. Token is stored in `localStorage` as `authToken`
4. Subsequent API calls include token in `Authorization` header:
   ```
   Authorization: Bearer <token>
   ```

### API Endpoints Used

#### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

#### User Management
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/profile/activity` - Get user activity

#### Crime Reports
- `POST /api/reports` - Create crime report
- `GET /api/reports` - Get reports (filtered by role)
- `GET /api/reports/:id` - Get specific report
- `PUT /api/reports/:id/status` - Update report status (Admin)

#### SOS Alerts
- `POST /api/sos` - Send SOS alert
- `GET /api/sos` - Get SOS alerts (filtered by role)
- `GET /api/sos/:id` - Get specific SOS alert
- `PUT /api/sos/:id/status` - Update SOS status (Admin)

#### Analytics (Admin Only)
- `GET /api/analytics/overview` - Dashboard overview
- `GET /api/analytics/reports` - Reports analytics
- `GET /api/analytics/sos` - SOS analytics

## 🚦 Development Workflow

### Running the Application

1. **Start Backend Server** (port 5000)
   ```bash
   # In backend directory
   npm run dev
   ```

2. **Start Frontend Server** (port 3000)
   ```bash
   # In frontend directory
   npm run dev
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Building for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔐 Security Features

- JWT token-based authentication
- Password hashing (handled by backend)
- Protected routes based on user roles
- Input validation and sanitization
- CORS configuration
- Secure token storage in localStorage

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Modern dark UI with gradient backgrounds
- **Form Validation**: Real-time validation with helpful error messages
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Accessibility**: ARIA labels and keyboard navigation support

## 📚 Documentation

- **Technical Specification**: See `app-information.md`
- **API Testing Guide**: See `POSTMAN_TESTING_GUIDE.md`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure backend server is running on port 5000
   - Check `NEXT_PUBLIC_API_BASE_URL` environment variable
   - Verify CORS settings on backend

2. **Authentication Issues**
   - Clear localStorage and try logging in again
   - Check if token has expired (tokens expire after 30 days)
   - Verify backend JWT secret configuration

3. **Build Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check Node.js version (requires 18+)
   - Clear `.next` folder and rebuild

## 📞 Support

For issues and questions, please contact the development team.

---

**Built with ❤️ for Campus Safety**

