# TaskMaster - MERN Stack Task Management System

A production-quality task management system built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring JWT authentication, role-based authorization, and a modern, responsive UI.


### Core Functionality
- **User Authentication**: Secure JWT-based authentication with registration and login
- **Role-Based Access Control**: Admin and User roles with different permissions
- **Task Management**: Complete CRUD operations for tasks
- **Priority System**: Tasks categorized as High, Medium, or Low priority
- **Status Tracking**: Mark tasks as Pending or Completed
- **Smart Pagination**: Backend-driven pagination for efficient data loading
- **Due Date Validation**: Prevents tasks from being created with past due dates
- **Responsive Design**: Beautiful, modern UI that works on all devices

### User Roles & Permissions

#### Admin
- Create tasks and assign them to users
- Edit and delete any task
- View all tasks in the system
- Manage users (view and remove)

#### Regular User
- View tasks assigned to them
- Update status of their tasks
- Edit their assigned tasks
- Mark tasks as completed/pending


## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend
- **React**: UI library with hooks
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first styling
- **Vite**: Build tool and dev server

## 🚀 Installation & Setup

### 1. Clone or Navigate to the Project


### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd ../frontend

# Install dependencies
npm install

# Environment is already configured in .env
```

**Frontend .env Configuration:**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🎯 Running the Application

### Start Backend Server

```bash
# From backend directory
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start Frontend Development Server

```bash
# From frontend directory (in a new terminal)
npm run dev
```

The frontend will start on `http://localhost:5173`

### Production Build

```bash
# Backend (from backend directory)
npm start

# Frontend (from frontend directory)
npm run build
```

## 🔑 Default Admin Credentials

For testing purposes, you'll need to create an admin user. You can either:

**Option 1: Register through UI and manually update in MongoDB**
1. Register a new user through the UI
2. Open MongoDB and find the user
3. Change the `role` field from "user" to "admin"

**Option 2: Use MongoDB directly**
Create an admin user directly in MongoDB with a hashed password.

**Recommended Admin Credentials:**
- **Email**: `admin@taskmanager.com`
- **Password**: `Admin@123`
- **Role**: `admin`

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/users` | Admin | Get all users |
| DELETE | `/api/auth/users/:id` | Admin | Delete user |

### Task Routes

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/tasks` | Admin | Create new task |
| GET | `/api/tasks?page=1&limit=10` | Private | Get paginated tasks |
| GET | `/api/tasks/:id` | Private | Get single task |
| PUT | `/api/tasks/:id` | Private* | Update task |
| DELETE | `/api/tasks/:id` | Admin | Delete task |
| PATCH | `/api/tasks/:id/status` | Private* | Update task status |

*Private routes allow admin or task owner

### Request/Response Examples

#### Register User
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### Create Task (Admin)
```json
POST /api/tasks
Headers: { "Authorization": "Bearer jwt_token" }
{
  "title": "Complete Project Documentation",
  "description": "Write comprehensive README and API docs",
  "dueDate": "2025-12-31",
  "priority": "high",
  "assignedTo": "user_id_here"
}

Response:
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Complete Project Documentation",
    "status": "pending",
    ...
  }
}
```

#### Get Tasks with Pagination
```json
GET /api/tasks?page=1&limit=10
Headers: { "Authorization": "Bearer jwt_token" }

Response:
{
  "success": true,
  "count": 10,
  "total": 25,
  "page": 1,
  "pages": 3,
  "data": [...]
}
```

## 🎨 UI Features

### Priority Color Coding
- **High Priority**: Red border and background
- **Medium Priority**: Yellow border and background
- **Low Priority**: Green border and background

### Visual Indicators
- Status badges (Pending/Completed)
- Priority badges
- Overdue task warnings
- Role-based UI elements (admin sees create/delete buttons)

### Responsive Design
- Mobile-friendly navigation
- Adaptive card layouts
- Touch-friendly buttons
- Gradient backgrounds with glassmorphism effects

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Authorization Middleware**: Role-based access control
- **Input Validation**: Server-side validation for all inputs
- **Protected Routes**: Frontend and backend route protection
- **CORS Configuration**: Controlled cross-origin requests

## 🧪 Testing the Application

### Test Flow

1. **Register a New User**: Create a regular user account
2. **Create Admin User**: Manually set a user's role to "admin" in MongoDB
3. **Login as Admin**: Test admin functionalities
4. **Create Tasks**: Assign tasks to users
5. **Test Pagination**: Create 10+ tasks to see pagination
6. **Login as User**: Switch to a regular user account
7. **View Assigned Tasks**: Verify users only see their tasks
8. **Update Status**: Mark tasks as completed
9. **Test Authorization**: Verify users can't access admin functions

## 🚀 Deployment Considerations

### Backend
- Set `NODE_ENV=production`
- Use strong JWT_SECRET
- Configure MongoDB Atlas for production
- Set up proper logging
- Enable HTTPS

### Frontend
- Build production bundle: `npm run build`
- Deploy dist folder to hosting service
- Update VITE_API_URL to production API
- Configure proper CORS on backend

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Author

Built as a production-ready MERN stack Task Management System demonstrating:
- Clean MVC architecture
- JWT authentication
- Role-based authorization
- RESTful API design
- Modern React patterns
- Responsive UI design

---

**Note**: This is a complete, production-ready application suitable for internship portfolios and real-world use cases.
