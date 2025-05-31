# Learning Management System (LMS) - Portfolio Project Technical Specification

## 1. Project Overview

**Objective**: Develop a functional Learning Management System using the MERN stack to demonstrate full-stack development skills for portfolio presentation.

**Project Type**: Collaborative portfolio project showcasing modern web development practices and technologies.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Core Features (MVP)](#3-core-features-mvp)
4. [Core Functionalities](#4-core-functionalities)
5. [Database Schema](#4-database-schema)
6. [API Endpoints](#5-api-endpoints)
7. [Folder Structure](#6-folder-structure)
8. [Key Features for Portfolio Demonstration](#7-key-features-for-portfolio-demonstration)
9. [Deployment Strategy](#9-deployment-strategy)
10. [Testing Approach](#10-testing-approach)
11. [Portfolio Presentation Points](#11-portfolio-presentation-points)
12. [Future Enhancements (Optional)](#12-future-enhancements-optional)
13. [Success Criteria](#13-success-criteria)

## 2. Technology Stack

### Frontend: React.js
- Component-based UI architecture
- React Router for navigation
- Context API for state management
- Responsive design using Tailwind
- AXIOS for fetching of data and React Query

### Backend: Node.js + Express.js
- RESTful API architecture
- JWT authentication
- Express middleware for validation and error handling
- File upload handling with Multer
- Bcrypt for hashing password
- Passport for google authentication
- CORS to allow Cross-Origin Resource Sharing

### Database: MongoDB
- Document-based data storage
- Mongoose ODM for data modeling
- Atlas cloud database or local MongoDB instance

### Additional Tools
- **Development**: Nodemon
- **Testing**: Mocha Chai
- **Version Control**: Git/GitHub
- **Deployment**: Vercel and Render

## 3. Core Features (MVP)

### 3.1 User Authentication
- User registration and login (traditional + Google SSO)
- JWT Authentication
- Google OAuth2.0 integration
- Basic profile management
- Role-based access (Student, Instructor, Admin)

### 3.2 Course Management
- Create/edit/delete courses (Instructors)
- Course listing and search
- Course enrollment/unenrollment
- Basic course content upload (text, images, PDFs, MDs)

### 3.3 Learning Interface
- Course dashboard for enrolled students
- Lesson/module navigation
- Progress tracking (percentage completion)
- Basic quiz functionality with instant feedback

### 3.4 User Dashboard
- Personalized dashboard for each user role
- Enrolled courses overview
- Progress statistics
- Recent activity feed

## 4. Core Functionalities

### 4.1 User Authentication
```javascript 
// Traditional Registration
function registerUser(userData) {
    if (!userData.email.includes("@")) {
        return { error: "Invalid email format" };
    }

    if(typeof userData.passsword !== "undefined" && userData.password !== ""){
        return { error: "Password must not be empty" }
    }
    
    const existingUser = findUserByEmail(userData.email);
    if (existingUser) {
        return { error: "Email already registered" };
    }
    
    const hashedPassword = bcrypt.hash(userData.password);
    const newUser = {
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        loginType: "local",
        role: userData.role || "student"
    };
    
    saveUserToDatabase(newUser);
    const token = generateJWT(newUser._id);
    return { success: true, token: token };
}

// Google SSO Authentication
function authenticateWithGoogle(googleProfile) {
    let user = findUserByGoogleId(googleProfile.id) || findUserByEmail(googleProfile.email);
    
    if (user) {
        user.profilePicture = googleProfile.picture;
        updateUserInDatabase(user);
    } else {
        user = {
            name: googleProfile.name,
            email: googleProfile.email,
            loginType: "google",
            password: null,
            role: "student"
        };
        saveUserToDatabase(user);
    }
    
    const token = generateJWT(user._id);
    return { success: true, token: token };
}

// Login Verification
function loginUser(email, password) {
    const user = findUserByEmail(email);
    if (!user) {
        return { error: "Invalid credentials" };
    }
    
    if (user.loginType === "google") {
        return { error: "Please use Google Sign-In" };
    }
    
    const isPasswordValid = bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return { error: "Invalid credentials" };
    }
    
    const token = generateJWT(user._id);
    return { success: true, token: token };
}
```

### 4.2 Course Management
```javascript
// Create Course (Instructor Only)
function createCourse(courseData, instructorId) {
    const instructor = findUserById(instructorId);
    if (instructor.role !== "instructor") {
        return { error: "Unauthorized access" };
    }
    
    if (!courseData.title || !courseData.description) {
        return { error: "Title and description are required" };
    }
    
    const newCourse = {
        title: courseData.title,
        description: courseData.description,
        instructor: instructorId,
        category: courseData.category,
        lessons: [],
        enrolledStudents: []
    };
    
    saveCourseToDatabase(newCourse);
    return { success: true, course: newCourse };
}

// Add Lesson to Course
function addLesson(courseId, lessonData, instructorId) {
    const course = findCourseById(courseId);
    if (course.instructor !== instructorId) {
        return { error: "Unauthorized access" };
    }
    
    const lesson = {
        title: lessonData.title,
        content: lessonData.content,
        materials: lessonData.materials || []
    };
    
    course.lessons.push(lesson);
    updateCourseInDatabase(course);
    return { success: true, course: course };
}

// Enroll Student in Course
function enrollStudent(courseId, studentId) {
    const course = findCourseById(courseId);
    const student = findUserById(studentId);
    
    if (student.role !== "student") {
        return { error: "Only students can enroll" };
    }
    
    if (course.enrolledStudents.includes(studentId)) {
        return { error: "Already enrolled in course" };
    }
    
    course.enrolledStudents.push(studentId);
    updateCourseInDatabase(course);
    
    const progressRecord = {
        student: studentId,
        course: courseId,
        completedLessons: [],
        quizScores: [],
        overallProgress: 0
    };
    
    saveProgressToDatabase(progressRecord);
    return { success: true, message: "Enrolled successfully" };
}
```

### 4.3 Learning Interface
```javascript
// Get Course Content for Student
function getCourseContent(courseId, studentId) {
    const course = findCourseById(courseId);
    if (!course.enrolledStudents.includes(studentId)) {
        return { error: "Not enrolled in this course" };
    }
    
    const progress = findProgressRecord(studentId, courseId);
    
    course.lessons.forEach((lesson, index) => {
        lesson.isCompleted = progress.completedLessons.includes(index);
        lesson.quizScore = progress.quizScores.find(score => score.lessonIndex === index)?.score || null;
    });
    
    return { success: true, course: course, progress: progress };
}

// Mark Lesson as Complete
function completeLesson(courseId, lessonIndex, studentId) {
    const progress = findProgressRecord(studentId, courseId);
    
    if (!progress.completedLessons.includes(lessonIndex)) {
        progress.completedLessons.push(lessonIndex);
    }
    
    const course = findCourseById(courseId);
    const totalLessons = course.lessons.length;
    progress.overallProgress = (progress.completedLessons.length / totalLessons) * 100;
    
    updateProgressInDatabase(progress);
    return { success: true, progress: progress };
}
```

### 4.4 Quiz System Implementation
```javascript
// Create Quiz Question (Instructor)
function createQuiz(courseId, lessonIndex, quizData) {
    const course = findCourseById(courseId);
    
    if (!quizData.questions || quizData.questions.length === 0) {
        return { error: "Quiz must have at least one question" };
    }
    
    course.lessons[lessonIndex].quiz = {
        questions: quizData.questions,
        totalPoints: quizData.questions.reduce((sum, q) => sum + q.points, 0)
    };
    
    updateCourseInDatabase(course);
    return { success: true, message: "Quiz created successfully" };
}

// Submit Quiz Answers (Student)
function submitQuiz(courseId, lessonIndex, answers, studentId) {
    const course = findCourseById(courseId);
    const quiz = course.lessons[lessonIndex].quiz;
    
    let score = 0;
    answers.forEach((answer, index) => {
        if (answer === quiz.questions[index].correctAnswer) {
            score += quiz.questions[index].points;
        }
    });
    
    const percentage = (score / quiz.totalPoints) * 100;
    const progress = findProgressRecord(studentId, courseId);
    
    const quizResult = {
        lessonIndex: lessonIndex,
        score: percentage,
        completedAt: new Date()
    };
    
    const existingScoreIndex = progress.quizScores.findIndex(s => s.lessonIndex === lessonIndex);
    if (existingScoreIndex >= 0) {
        progress.quizScores[existingScoreIndex] = quizResult;
    } else {
        progress.quizScores.push(quizResult);
    }
    
    if (percentage >= 70) {
        completeLesson(courseId, lessonIndex, studentId);
    }
    
    updateProgressInDatabase(progress);
    return { success: true, score: percentage, results: quiz.questions };
}
```

### 4.5 Dashboard Data Generation
```javascript
// Student Dashboard
function generateStudentDashboard(studentId) {
    const enrolledCourses = findCoursesByStudent(studentId);
    const dashboardData = {
        totalEnrolledCourses: enrolledCourses.length,
        completedCourses: 0,
        averageProgress: 0,
        recentActivity: []
    };
    
    let totalProgress = 0;
    enrolledCourses.forEach(course => {
        const progress = findProgressRecord(studentId, course._id);
        totalProgress += progress.overallProgress;
        
        if (progress.overallProgress === 100) {
            dashboardData.completedCourses++;
        }
        
        dashboardData.recentActivity.push({
            courseTitle: course.title,
            lastActivity: progress.updatedAt,
            progress: progress.overallProgress
        });
    });
    
    dashboardData.averageProgress = totalProgress / enrolledCourses.length || 0;
    dashboardData.recentActivity.sort((a, b) => b.lastActivity - a.lastActivity).slice(0, 5);
    
    return dashboardData;
}

// Instructor Dashboard
function generateInstructorDashboard(instructorId) {
    const instructorCourses = findCoursesByInstructor(instructorId);
    const dashboardData = {
        totalCourses: instructorCourses.length,
        totalStudents: 0,
        activeStudents: 0,
        coursesNeedingAttention: []
    };
    
    instructorCourses.forEach(course => {
        dashboardData.totalStudents += course.enrolledStudents.length;
        
        let activeCount = 0;
        course.enrolledStudents.forEach(studentId => {
            const progress = findProgressRecord(studentId, course._id);
            const lastActivity = new Date(progress.updatedAt);
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            
            if (lastActivity > sevenDaysAgo) {
                activeCount++;
            }
        });
        
        dashboardData.activeStudents += activeCount;
        
        if (activeCount < course.enrolledStudents.length * 0.5) {
            dashboardData.coursesNeedingAttention.push(course.title);
        }
    });
    
    return dashboardData;
}
```

### 4.6 Progress Tracking Algorithm
```javascript
// Calculate Overall Course Progress
function calculateCourseProgress(studentId, courseId) {
    const progress = findProgressRecord(studentId, courseId);
    const course = findCourseById(courseId);
    
    const totalLessons = course.lessons.length;
    const completedLessons = progress.completedLessons.length;
    
    const lessonWeight = 0.7;
    const quizWeight = 0.3;
    
    const lessonProgress = (completedLessons / totalLessons) * lessonWeight;
    
    const lessonsWithQuizzes = course.lessons.filter(lesson => lesson.quiz).length;
    const passedQuizzes = progress.quizScores.filter(score => score.score >= 70).length;
    const quizProgress = lessonsWithQuizzes > 0 ? (passedQuizzes / lessonsWithQuizzes) * quizWeight : 0;
    
    const overallProgress = (lessonProgress + quizProgress) * 100;
    
    progress.overallProgress = Math.round(overallProgress);
    updateProgressInDatabase(progress);
    
    return progress.overallProgress;
}
```

## 5. Database Schema

### Users Collection
```javascript
{
    _id: ObjectId,
    name: String,
    email: String (unique),
    password: {
        type: String,
        required: function () {
            return this.loginType === 'local';
        },
        validate: {
        validator: function (v) {
        // Require non-empty string if loginType is local
            return this.loginType !== 'local' || (typeof v === 'string' && v.trim().length > 0);
            },
            message: 'Password cannot be empty for local users.'
        }
    },
    loginType: {
        type: String,
        enum: ['local', 'google'],
        default: 'local'
    },    
    role: String (student/instructor/admin),
    avatar: String (optional),
    createdAt: Date,
    updatedAt: Date
}
```

### Courses Collection
```javascript
{
    _id: ObjectId,
    title: String,
    description: String,
    instructor: ObjectId (ref: User),
    category: String,
    lessons: [
        {
        title: String,
        content: String,
        materials: [String] // file paths
        }
    ],
    enrolledStudents: [ObjectId] (ref: User),
    createdAt: Date,
    updatedAt: Date
}
```

### Progress Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId (ref: User),
  course: ObjectId (ref: Course),
  completedLessons: [Number], // lesson indices
  quizScores: [
    {
      lessonIndex: Number,
      score: Number,
      completedAt: Date
    }
  ],
  overallProgress: Number // percentage,
}
```

## 6. API Endpoints

### Authentication Routes
- `POST /api/auth/register` - User registration 
- `POST /api/auth/login` - User login 
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `GET /api/auth/google` - Initiate Google OAuth
- `GET /api/auth/google/callback` - Google OAuth callback

### Course Routes
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get specific course
- `POST /api/courses` - Create course (instructor only)
- `PUT /api/courses/:id` - Update course (instructor only)
- `DELETE /api/courses/:id` - Delete course (instructor only)
- `POST /api/courses/:id/enroll` - Enroll in course (student)

### Progress Routes
- `GET /api/progress/:courseId` - Get user progress for course
- `PUT /api/progress/:courseId` - Update progress
- `POST /api/progress/:courseId/quiz` - Submit quiz results

## 7. Folder Structure

```
lms-project/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── services/      # API calls
│   │   ├── utils/         # Helper functions
│   │   └── styles/        # CSS files
├── server/                # Node.js backend
│   ├── config/           # Database config
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Custom middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── uploads/         # File uploads
│   └── utils/           # Helper functions
├── README.md
└── package.json
```

## 8. Key Features for Portfolio Demonstration

### Technical Skills Showcased
- **Frontend**: React hooks, component composition, responsive design
- **Backend**: RESTful API design, authentication, file handling
- **Database**: NoSQL data modeling, relationships, queries
- **Security**: Password hashing, JWT tokens, input validation
- **Testing**: Unit tests for key components and API endpoints

### Best Practices Implemented
- Clean, modular code architecture
- Proper error handling and validation
- Responsive design principles
- Git workflow with meaningful commits
- Documentation and code comments

## 9. Deployment Strategy

### Development Environment
- Local MongoDB or Atlas connection
- Environment variables for sensitive data
- Hot reload for development efficiency

### Production Deployment
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas
- **File Storage**: Uploadthing

## 10. Testing Approach

### Frontend Testing
- Component unit tests with React Testing Library
- User interaction testing
- Responsive design testing

### Backend Testing
- API endpoint testing with Jest/Supertest
- Authentication middleware testing
- Database operation testing

## 11. Portfolio Presentation Points

### Technical Achievements
- Full-stack application using modern technologies
- Secure authentication and authorization
- Database design and relationships
- RESTful API development
- Responsive web design

### Problem-Solving Demonstrations
- User experience optimization
- Performance considerations
- Security implementation
- Code organization and maintainability

## 12. Future Enhancements (Optional)

If time permits or for continued development:
- Real-time chat/messaging
- Video content support
- Advanced analytics dashboard
- Mobile app version with React Native
- Integration with external APIs
- Payment integration using Stripe

## 13. Success Criteria

### Functional Requirements
- Users can register, login, and manage profiles
- Instructors can create and manage courses
- Students can enroll and track progress
- All CRUD operations work correctly
- Application is responsive and user-friendly

### Technical Requirements
- Clean, well-documented code
- Proper error handling throughout
- Secure authentication implementation
- Successfully deployed and accessible online
- Comprehensive README with setup instructions