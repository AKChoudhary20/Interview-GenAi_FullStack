# Gen AI - Interview Platform

This project is designed to simulate a real-world product where users can upload their resumes, analyze job descriptions, detect skill gaps, and generate AI-powered interview questions and ATS-optimized resumes..

## 🎯 Project Overview

This platform allows users to:
- Register and log in securely
- Take AI-powered interviews
- Generate comprehensive interview reports
- Access a user-friendly dashboard

## 🏗️ Project Structure

```
gen-ai/
├── Backend/          # Node.js/Express API server
│   ├── src/
│   │   ├── app.js           # Express app setup
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route handlers
│   │   ├── middlewares/     # Auth, file upload middleware
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   └── services/        # Business logic & AI integration
│   ├── server.js            # Entry point
│   ├── package.json         # Backend dependencies
│   └── .gitignore
│
└── Frontend/         # React + Vite application
    ├── src/
    │   ├── features/        # Feature-based structure
    │   │   ├── auth/        # Authentication module
    │   │   └── interview/   # Interview module
    │   ├── App.jsx          # Main app component
    │   └── main.jsx         # Entry point
    ├── package.json         # Frontend dependencies
    ├── vite.config.js       # Vite configuration
    └── .gitignore
```

## 🔧 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js 5.x
- **Database:** MongoDB with Mongoose
- **AI:** Google Generative AI API
- **Authentication:** JWT (jsonwebtoken)
- **File Upload:** Multer
- **Password Hashing:** bcryptjs
- **PDF Processing:** pdf-parse
- **Validation:** Zod

### Frontend
- **Library:** React 19.x
- **Build Tool:** Vite
- **Styling:** SCSS/Sass
- **Routing:** React Router 7.x
- **HTTP Client:** Axios
- **Linter:** ESLint

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Google Generative AI API key

### Installation

#### Backend Setup
```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
PORT=5000
```

#### Frontend Setup
```bash
cd Frontend
npm install
```

### Running the Application

#### Development Mode

**Backend:**
```bash
cd Backend
npm run dev
```
The server will run on `http://localhost:5000`

**Frontend:**
```bash
cd Frontend
npm run dev
```
The app will run on `http://localhost:5173`

#### Production Build

**Backend:**
```bash
cd Backend
npm start
```

**Frontend:**
```bash
cd Frontend
npm run build
npm run preview
```

## 📝 Features

- **User Authentication:** Secure login and registration with JWT
- **AI-Powered Interviews:** Real-time interview generation using Google GenAI
- **File Processing:** Support for PDF resumes and documents
- **Interview Reports:** Automated evaluation and reporting
- **Blacklist Management:** Token blacklisting for logout functionality
- **Responsive UI:** Mobile-friendly interface built with React and SCSS

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Token blacklisting on logout
- CORS configuration
- Environment variables for sensitive data

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Interviews
- `POST /api/interviews/start` - Start a new interview
- `GET /api/interviews/:id` - Get interview details
- `POST /api/interviews/:id/report` - Generate interview report

## 🛠️ Development Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 📦 Deployment

### Backend Deployment (Heroku, Railway, Render, etc.)
1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible
3. Deploy using git push or platform CLI

### Frontend Deployment (Vercel, Netlify, etc.)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting platform

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 👤 Author

[Your Name/Profile](https://github.com/AKChoudhary20)

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Coding! 🚀**
