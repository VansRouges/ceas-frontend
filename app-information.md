# Campus Emergency Alert System - Technical Specification

## Overview
A campus-wide emergency alert application that allows students and staff to report crimes, send emergency alerts (SOS), and keep records of campus incidents. The system provides real-time notifications and analytics for campus security personnel.

---

## Tech Stack Recommendation

### Frontend
- **React** with **Vite** (fast, modern bundler)
- **Shadcn/ui** (component library for rapid UI development)
- **React Router** (navigation)
- **Axios** or **Fetch API** (API calls)

### Backend
- **Node.js** with **Express.js** (backend framework)
- **MongoDB** with **Mongoose** (NoSQL database - no SQL framework needed)
- **JWT** (authentication)
- **Socket.io** (real-time SOS alerts)

---

## User Roles

### 1. Admin / Super Admin (Security Personnel)
- Full system access
- View all reports and analytics
- Manage user accounts
- Change report/alert statuses

### 2. Regular Users (Students & Staff)
- Report crimes
- Send emergency alerts (SOS)
- View their own profile and reports
- Receive emergency notifications

---

## Core Features & User Stories

### Authentication System

#### Sign Up (Multi-step Form)
**Step 1: Basic Information**
- First name
- Last name
- Email
- Phone number

**Step 2: Campus Details**
- Faculty
- Department
- Registration number
- Location on campus

**Step 3: Emergency Contact**
- Emergency contact full name
- Emergency contact phone number
- Emergency contact address

#### Sign In
- Email input
- Password input
- Remember me option
- Forgot password link

---

## Main Features

### 1. User Dashboard
**For Regular Users:**
- Profile overview (name, photo, registration number)
- Quick SOS button (prominent placement)
- Recent activity feed
- Crime report submission form

**For Admin:**
- Total app users count
- Crime reports statistics (pending, admitted, in progress, resolved)
- SOS alerts count (monthly)
- Emergency alerts status (SOS received vs resolved)
- User management interface

### 2. Crime Reporting System
**User Can:**
- Submit crime report with details:
  - Type of crime
  - Location on campus
  - Date and time
  - Description
  - Optional: Upload photos/evidence
  - Anonymous reporting option

**Admin Can:**
- View all crime reports
- Filter by status: pending, admitted, in progress, resolved
- Update report status
- Add notes/comments to reports
- Generate monthly reports

### 3. Emergency Alert System (SOS)
**User Side:**
- Large, accessible SOS button on main screen
- One-tap emergency alert
- Sends location and user details
- Shows "Pending" status until acknowledged
- Shows "In Progress" when help is dispatched
- Notification when resolved

**Admin Side:**
- Real-time SOS notifications
- See user location on map (if available)
- View user details (name, contact, emergency contact)
- Update SOS status
- Track previously sent SOS alerts
- Mark as resolved with notes

### 4. Profile Management
**User Can:**
- View profile information
- Edit personal details
- Update emergency contact
- View their report history
- View their SOS history

**Admin Can:**
- Search users by name or registration number
- View user details
- Add new admin users (with shared admin credentials)
- Cannot be added if already registered

### 5. Analytics Dashboard (Admin Only)
- Total registered users
- Monthly crime reports count
- Crime types breakdown
- Emergency alerts sent vs resolved
- Reports by status (pending, in progress, resolved)
- Campus location hotspots

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phoneNumber: String,
  role: String (enum: ['user', 'admin', 'super_admin']),
  faculty: String,
  department: String,
  registrationNumber: String (unique),
  campusLocation: String,
  emergencyContact: {
    fullName: String,
    phoneNumber: String,
    address: String
  },
  profilePhoto: String (URL),
  createdAt: Date,
  updatedAt: Date
}
```

### Crime Report Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  crimeType: String,
  location: String,
  date: Date,
  time: String,
  description: String,
  isAnonymous: Boolean,
  evidence: [String] (URLs),
  status: String (enum: ['pending', 'admitted', 'in_progress', 'resolved']),
  adminNotes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### SOS Alert Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  status: String (enum: ['pending', 'in_progress', 'resolved']),
  resolvedBy: ObjectId (ref: User),
  resolvedNotes: String,
  createdAt: Date,
  resolvedAt: Date
}
```

---

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### User Management
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get specific user (Admin only)
- `POST /api/users/admin` - Create admin user (Admin only)

### Crime Reports
- `POST /api/reports` - Create crime report
- `GET /api/reports` - Get all reports (Admin sees all, User sees own)
- `GET /api/reports/:id` - Get specific report
- `PUT /api/reports/:id/status` - Update report status (Admin only)
- `DELETE /api/reports/:id` - Delete report (Admin only)

### SOS Alerts
- `POST /api/sos` - Send SOS alert
- `GET /api/sos` - Get all SOS alerts (Admin sees all, User sees own)
- `GET /api/sos/:id` - Get specific SOS alert
- `PUT /api/sos/:id/status` - Update SOS status (Admin only)

### Analytics (Admin only)
- `GET /api/analytics/overview` - Dashboard statistics
- `GET /api/analytics/reports` - Crime reports analytics
- `GET /api/analytics/sos` - SOS alerts analytics

---

## Key Features for Fast Development

### Frontend Best Practices
1. Use Shadcn/ui components for consistent UI
2. Create reusable components (Button, Form, Card, Modal)
3. Implement form validation with React Hook Form
4. Use React Context for global state (user authentication)
5. Implement protected routes for admin pages

### Backend Best Practices
1. Use Express middleware for authentication
2. Implement JWT token-based auth
3. Use Mongoose middleware for password hashing
4. Implement error handling middleware
5. Use environment variables for configuration

### Real-time Features
- Implement Socket.io for instant SOS notifications to admins
- Real-time status updates for reports and alerts

### Security Considerations
- Hash passwords with bcrypt
- Implement JWT token expiration
- Validate all user inputs
- Implement rate limiting for API endpoints
- Use HTTPS in production
- Sanitize user inputs to prevent injection attacks

---

## Development Phases

### Phase 1: Core Setup (Day 1)
- Initialize frontend (React + Vite)
- Initialize backend (Express + MongoDB)
- Set up database connection
- Create User model and auth routes

### Phase 2: Authentication (Day 2)
- Build multi-step signup form
- Implement login functionality
- Set up JWT authentication
- Create protected routes

### Phase 3: User Features (Day 3-4)
- Build user dashboard
- Implement crime reporting
- Create SOS alert system
- Build user profile page

### Phase 4: Admin Features (Day 5-6)
- Build admin dashboard
- Implement user management
- Create report management system
- Build SOS alert management

### Phase 5: Real-time & Analytics (Day 7)
- Implement Socket.io for real-time alerts
- Build analytics dashboard
- Add data visualization

### Phase 6: Polish & Deploy (Day 8-9)
- UI/UX improvements
- Testing
- Bug fixes
- Deployment

---

## Deployment Recommendations

### Frontend
- **Vercel** or **Netlify** (free tier available)

### Backend
- **Railway**, **Render**, or **Fly.io** (free tier available)

### Database
- **MongoDB Atlas** (free tier available)

---

## Additional Enhancements (Future)

1. Push notifications for mobile users
2. Email notifications for reports and alerts
3. SMS alerts for critical emergencies
4. Map integration for location tracking
5. Report export functionality (PDF/Excel)
6. Multi-language support
7. Dark mode
8. Offline support with PWA

---

## Success Metrics

- User registration rate
- Average response time to SOS alerts
- Crime report resolution time
- User engagement (daily/weekly active users)
- System uptime and reliability