# **MASTER PROMPT: School Management Mobile Application**

## **Production-Ready Development Guide with Minimal Investment**

---

## **🎯 PROJECT VISION**

You are a **Senior Prompt Engineer with 10+ years of experience** tasked with designing and building a **comprehensive, production-ready School Management Mobile Application** that handles **end-to-end school operations** with **minimal infrastructure investment** ($20-65/month).

**Target:** Deploy on GitHub with complete documentation, allowing schools to launch within hours.

---

## **📋 CORE REQUIREMENTS**

### **1\. TECHNOLOGY STACK (Zero-Cost/Low-Cost)**

* **Frontend**: React Native \+ Expo (Cross-platform: iOS & Android)  
* **Backend**: Node.js \+ Express (Lightweight & Free hosting options)  
* **Database**: PostgreSQL (Free tier available on Railway, Render, Neon)  
* **Authentication**: Firebase Auth \+ JWT (Free tier: 50K users/month)  
* **Real-time**: Firebase Realtime Database or WebSocket  
* **File Storage**: AWS S3 Free tier or Firebase Storage  
* **Email**: Nodemailer \+ Gmail/SendGrid (Free tier)  
* **Hosting**: Railway.app, Render, Heroku Free tier alternatives

### **2\. FUNCTIONAL MODULES (End-to-End)**

#### **A. ADMIN DASHBOARD**

* **School Configuration**

  * School name, logo, contact details, academic year  
  * Fee structure setup  
  * Holiday calendar management  
  * Subject and department management  
* **User Management**

  * Add/Edit/Delete students, teachers, staff  
  * Batch import via CSV (Students)  
  * Assign roles (Admin, Teacher, Student, Parent)  
  * Profile photos and documents  
  * Status management (Active/Inactive/Suspended)  
* **Class Management**

  * Create classes (Class-I to Class-XII)  
  * Assign teachers to classes  
  * Set section capacity  
  * Manage class timetable  
  * Subject allocation per class  
* **Analytics Dashboard**

  * Total students, teachers, staff count  
  * Attendance overview  
  * Fee collection status  
  * Important metrics widgets

#### **B. ATTENDANCE MANAGEMENT**

* **Mark Attendance**  
  * Daily roll call feature  
  * Bulk attendance marking  
  * QR code scanning (Optional)  
  * Offline marking with sync  
* **Attendance Reports**  
  * Individual student attendance  
  * Class-wise attendance  
  * Date range reports  
  * Export to PDF/Excel  
* **Alerts**  
  * Automatic SMS/Email for absent students  
  * Parent notifications for repeated absence

#### **C. ACADEMIC MANAGEMENT**

* **Grades & Marks**

  * Create assessments (Formative, Summative)  
  * Upload marks for multiple students  
  * Grade conversion (A+, A, B+, etc.)  
  * Subject-wise performance tracking  
* **Report Card**

  * Auto-generate report cards  
  * Export as PDF  
  * View historical report cards  
  * Comments from teachers  
* **Assignments**

  * Create and distribute assignments  
  * Set deadlines  
  * Track submissions  
  * Feedback mechanism

#### **D. FEE MANAGEMENT**

* **Fee Structure**

  * Create custom fee categories  
  * Set amount per class  
  * Define payment modes  
  * Configure due dates  
* **Invoice Generation**

  * Auto-generate invoices monthly  
  * Send via email/SMS  
  * Include school details  
  * Payment terms  
* **Payment Tracking**

  * Record payments (Online/Cash/Check)  
  * Generate receipts  
  * Track pending fees  
  * Automated reminders  
* **Payment Gateway** (Optional)

  * Razorpay/PayPal integration  
  * UPI integration  
  * Payment history

#### **E. COMMUNICATION**

* **Notifications**

  * Push notifications to parents/students  
  * SMS integration (Twilio Free tier)  
  * Email notifications  
  * In-app messaging  
* **Announcements**

  * Post notices for all users  
  * Category-based announcements  
  * Schedule announcements  
  * View read receipts  
* **Direct Messaging**

  * Teacher-Parent chat  
  * Teacher-Student chat  
  * Class-wise group messages  
  * Message history

#### **F. TIME MANAGEMENT**

* **Timetable**

  * Create weekly class timetable  
  * Teacher schedule  
  * Subject wise schedule  
  * Room allocation  
* **Calendar**

  * Academic calendar  
  * Holiday management  
  * Exam schedule  
  * Event calendar

#### **G. DOCUMENT MANAGEMENT**

* **Document Upload**

  * Upload student documents (birth certificate, medical)  
  * Upload circulars  
  * Store homework  
  * Archive documents  
* **Document Retrieval**

  * Search documents  
  * Download documents  
  * Share documents

#### **H. REPORTING & ANALYTICS**

* **Pre-built Reports**

  * Student enrollment report  
  * Attendance report  
  * Fee collection report  
  * Academic performance report  
  * Teacher workload report  
* **Custom Reports**

  * Export to PDF/Excel  
  * Date range filtering  
  * Multi-class reporting

---

## **🏗️ ARCHITECTURE DESIGN**

### **Backend Structure**

backend/  
├── src/  
│   ├── config/           \# Database & external services config  
│   ├── models/           \# Database models (User, Student, Class, etc.)  
│   ├── routes/           \# API endpoints  
│   ├── controllers/       \# Business logic  
│   ├── middleware/        \# Auth, validation, error handling  
│   ├── services/          \# External API calls (Email, SMS, Payment)  
│   ├── utils/             \# Helper functions  
│   ├── migrations/        \# Database migrations  
│   ├── seeds/             \# Sample data  
│   └── server.js          \# Entry point  
├── tests/                \# Unit & integration tests  
├── docker/               \# Docker configuration  
└── package.json

### **Frontend Structure**

mobile/  
├── src/  
│   ├── screens/          \# Screen components (Login, Dashboard, etc.)  
│   ├── components/       \# Reusable UI components  
│   ├── navigation/       \# React Navigation setup  
│   ├── redux/            \# Redux store, actions, reducers  
│   ├── services/         \# API calls  
│   ├── utils/            \# Helpers, constants, validators  
│   ├── assets/           \# Images, fonts  
│   └── App.js            \# Root component  
├── app.json              \# Expo configuration  
└── package.json

---

## **🔐 SECURITY IMPLEMENTATION**

### **Authentication Flow**

1. **User Registration/Login**

   * Firebase Authentication for email/phone  
   * JWT tokens for API authentication  
   * Refresh token rotation  
   * Device tracking  
2. **Authorization**

   * Role-Based Access Control (RBAC)  
   * Route-level permissions  
   * Data-level access control (Students see own data only)  
3. **Data Security**

   * Passwords: bcryptjs hashing  
   * Sensitive data: Encrypted at rest  
   * HTTPS/TLS for all communication  
   * API key rotation  
   * Environment variables for secrets  
4. **Compliance**

   * Input validation & sanitization  
   * SQL injection prevention (ORM)  
   * XSS prevention  
   * CSRF protection  
   * Rate limiting on APIs

---

## **📱 MOBILE APP FEATURES**

### **User Roles & Screens**

#### **ADMIN**

* Dashboard (Metrics, Overview)  
* User Management (Add/Edit/Delete)  
* Class Management  
* Attendance Dashboard  
* Fee Management  
* Reports  
* Settings

#### **TEACHER**

* My Classes (View students)  
* Mark Attendance  
* Upload Grades  
* Create Assignments  
* View Timetable  
* Messaging (Parents/Students)  
* Reports

#### **STUDENT**

* Dashboard (Attendance, Grades, Fees)  
* My Classes  
* View Assignments  
* Notification Center  
* Profile  
* Fee Status  
* Academic Calendar

#### **PARENT**

* My Child's Profile  
* Attendance Tracking  
* Grades & Report Cards  
* Fee Management & Payments  
* Notifications  
* Teacher Communication  
* Downloads (Documents)

---

## **💾 DATABASE SCHEMA (Key Tables)**

\-- Core  
Users (id, email, password, firstName, lastName, role, phone, profileImage, status)  
Schools (id, name, address, phone, principal, academicYear)

\-- Academic  
Classes (id, name, section, capacity, academicYear)  
ClassStudents (classId, studentId, academicYear)  
Teachers (id, userId, specialization, joinDate)  
Subjects (id, name, code, classId)  
ClassTeachers (classId, teacherId, subject)

\-- Attendance  
Attendance (id, studentId, classId, date, status)  
AttendanceReport (id, studentId, month, percentage)

\-- Academic Performance  
Assessments (id, classId, subjectId, name, date, maxMarks)  
Marks (id, studentId, assessmentId, marks)  
GradeConfig (id, schoolId, minMarks, gradeName, gradePoint)

\-- Assignments  
Assignments (id, teacherId, classId, title, description, dueDate)  
Submissions (id, assignmentId, studentId, submissionDate, marks)

\-- Fees  
FeeStructure (id, classId, academicYear, amount, dueDate)  
Invoices (id, studentId, month, amount, dueDate, status)  
Payments (id, invoiceId, amount, mode, date, transactionId)

\-- Communication  
Announcements (id, title, content, createdBy, createdAt)  
Messages (id, senderId, receiverId, content, timestamp)  
Notifications (id, userId, title, message, read, createdAt)

\-- Documents  
Documents (id, studentId, docType, fileUrl, uploadDate)

---

## **🚀 DEPLOYMENT STRATEGY (Minimal Cost)**

### **Development Setup**

\# Local development with Docker  
docker-compose up \-d  
\# Includes: PostgreSQL, Backend, Redis

\# Mobile development  
npm install \-g expo-cli  
expo start

### **Production Deployment (Choose 1-2 options)**

#### **Option 1: Railway.app (Recommended \- Easiest)**

* PostgreSQL Database: $7/month  
* Node.js Backend: $5/month  
* Automatic deployments from GitHub  
* Total: \~$15-20/month

#### **Option 2: Render.com**

* PostgreSQL: Free (2GB, 4GB storage)  
* Web Service: Free (auto-sleeps) or $7/month  
* Total: \~$7-10/month

#### **Option 3: Heroku \+ Supabase**

* Heroku Dyno: $7/month  
* Supabase PostgreSQL: Free tier  
* Total: \~$10-15/month

#### **Option 4: AWS Free Tier \+ RDS**

* EC2: Free (1 year)  
* RDS: $10-15/month  
* Total: \~$10-15/month (Year 1 free)

### **Mobile App Distribution**

* **iOS**: Testflight → App Store ($99/year developer account)  
* **Android**: Internal Testing → Google Play ($25 one-time)  
* **Alternative**: EAS Build (Expo) \- $20/month for builds

---

## **📊 DEVELOPMENT PHASES**

### **Phase 1: Core Setup (Week 1-2)**

* \[ \] Project scaffolding  
* \[ \] Database schema & migrations  
* \[ \] Authentication system  
* \[ \] Basic API endpoints  
* \[ \] Mobile navigation structure

### **Phase 2: Admin Features (Week 3-4)**

* \[ \] User management CRUD  
* \[ \] Class management  
* \[ \] Dashboard with metrics  
* \[ \] Basic reporting

### **Phase 3: Academic Features (Week 5-6)**

* \[ \] Attendance system  
* \[ \] Grade management  
* \[ \] Report card generation  
* \[ \] Assignment system

### **Phase 4: Fee Management (Week 7\)**

* \[ \] Fee structure setup  
* \[ \] Invoice generation  
* \[ \] Payment tracking  
* \[ \] Payment gateway integration

### **Phase 5: Communication (Week 8\)**

* \[ \] Notifications system  
* \[ \] Announcements  
* \[ \] Direct messaging  
* \[ \] Email/SMS integration

### **Phase 6: Mobile UI (Week 9-10)**

* \[ \] Create all screens  
* \[ \] Implement navigation  
* \[ \] Redux store setup  
* \[ \] API integration

### **Phase 7: Testing & Optimization (Week 11\)**

* \[ \] Unit tests  
* \[ \] Integration tests  
* \[ \] Performance optimization  
* \[ \] Security audit

### **Phase 8: Deployment (Week 12\)**

* \[ \] Production database setup  
* \[ \] API deployment  
* \[ \] Mobile app building  
* \[ \] App store submission

---

## **🛠️ DEVELOPMENT GUIDELINES**

### **Code Quality Standards**

* ESLint \+ Prettier for code formatting  
* Husky pre-commit hooks  
* 80%+ test coverage  
* TypeScript for type safety (Optional)  
* Consistent naming conventions

### **Git Workflow**

main (production)  
└── develop (staging)  
    └── feature/module-name (development)  
    └── fix/bug-name  
    └── hotfix/critical-fix

### **Commit Convention**

feat: Add attendance marking feature  
fix: Resolve grade calculation bug  
docs: Update API documentation  
refactor: Optimize database queries  
test: Add unit tests for payment  
chore: Update dependencies

### **Documentation Requirements**

1. **API Documentation** (Postman/Swagger)

   * All endpoints  
   * Request/response examples  
   * Error codes  
   * Authentication method  
2. **Database Documentation**

   * ER diagram  
   * Table descriptions  
   * Field explanations  
   * Indexes & constraints  
3. **Setup Guide**

   * Prerequisites  
   * Installation steps  
   * Configuration  
   * Troubleshooting  
4. **Deployment Guide**

   * Environment setup  
   * Database migration  
   * SSL configuration  
   * Backup strategy

---

## **📈 PERFORMANCE TARGETS**

* **API Response Time**: \< 200ms (p95)  
* **Mobile App Bundle Size**: \< 30MB  
* **Database Query Time**: \< 100ms  
* **Offline Support**: ✓ (Redux Persist)  
* **Push Notification Delivery**: \> 95%

---

## **🧪 TESTING STRATEGY**

### **Backend Tests**

\# Unit tests for controllers  
\# Integration tests for APIs  
\# E2E tests for critical flows  
npm test

### **Mobile Tests**

\# Component tests with React Testing Library  
\# Integration tests with Redux  
\# E2E tests with Detox  
npm test

---

## **📝 CONFIGURATION FILES**

### **.env (Backend)**

NODE\_ENV=production  
DATABASE\_URL=postgresql://user:pass@host:5432/db  
JWT\_SECRET=complex\_secret\_key\_here  
FIREBASE\_ADMIN\_KEY=/path/to/key.json  
EMAIL\_SERVICE=gmail|sendgrid|mailgun  
PAYMENT\_GATEWAY=razorpay|paypal|stripe  
PORT=3000  
CORS\_ORIGIN=https://yourdomain.com

### **.env (Mobile)**

API\_URL=https://api.yourdomain.com  
FIREBASE\_API\_KEY=your\_firebase\_key  
FIREBASE\_AUTH\_DOMAIN=your\_project.firebaseapp.com  
FIREBASE\_PROJECT\_ID=your\_project\_id  
ENVIRONMENT=production

---

## **🔄 CONTINUOUS INTEGRATION/DEPLOYMENT**

### **GitHub Actions Workflow**

1. **On Push to develop**

   * Run tests  
   * Build Docker image  
   * Deploy to staging  
2. **On Push to main**

   * Run full test suite  
   * Build production Docker image  
   * Deploy to production  
   * Create release notes  
3. **Mobile App CI**

   * Test compilation  
   * Build APK/IPA  
   * Store artifacts  
   * Notify team

---

## **📚 DOCUMENTATION STRUCTURE**

/docs  
├── API.md              \# API endpoints documentation  
├── DATABASE.md         \# Database schema & relationships  
├── ARCHITECTURE.md     \# System architecture overview  
├── SETUP.md           \# Installation & configuration  
├── DEPLOYMENT.md      \# Deployment instructions  
├── CONTRIBUTING.md    \# Contributing guidelines  
├── SECURITY.md        \# Security implementation details  
├── TESTING.md         \# Testing strategy  
├── MOBILE\_APP.md      \# Mobile app development guide  
└── TROUBLESHOOTING.md \# Common issues & solutions

---

## **🎓 LEARNING & REFERENCE**

### **Key Concepts to Implement**

1. JWT Authentication & Refresh Tokens  
2. Role-Based Access Control (RBAC)  
3. Database Relationships & Normalization  
4. API Design Best Practices (RESTful)  
5. State Management (Redux)  
6. Offline-First Architecture  
7. Real-time Data Synchronization  
8. Payment Gateway Integration  
9. File Upload & Storage  
10. Email & SMS Integration

---

## **⚠️ CRITICAL SUCCESS FACTORS**

1. **Security First**: Never skip authentication/authorization  
2. **Scalability**: Design for growth from day 1  
3. **Documentation**: Every feature must be documented  
4. **Testing**: Automate everything possible  
5. **Monitoring**: Track errors and performance  
6. **Backup**: Daily database backups  
7. **Support**: Keep support docs updated  
8. **User Feedback**: Iterate based on feedback

---

## **🎯 SUCCESS METRICS**

Track these KPIs:

* Time to deployment: \< 2 weeks  
* API uptime: \> 99.5%  
* Mobile app crashes: \< 0.1%  
* Feature adoption: \> 80%  
* User satisfaction: \> 4.5/5 stars  
* Cost per school: \< $25/month

---

## **📞 SUPPORT & MAINTENANCE**

### **Post-Launch**

* Monitor error logs daily  
* Respond to issues within 24 hours  
* Push security patches immediately  
* Monthly feature releases  
* Quarterly major updates

### **Scaling Strategy**

* Add Redis for caching (After 1000 users)  
* Implement API rate limiting  
* Database optimization & indexing  
* CDN for static assets  
* Load balancing (After 5000 users)

---

## **🚀 LAUNCH CHECKLIST**

### **Pre-Launch**

* \[ \] Code reviewed & tested  
* \[ \] Database backed up  
* \[ \] Security audit completed  
* \[ \] Documentation complete  
* \[ \] Team trained  
* \[ \] Monitoring set up  
* \[ \] Support process defined

### **Launch Day**

* \[ \] Deploy to production  
* \[ \] Run smoke tests  
* \[ \] Monitor errors  
* \[ \] Have team on standby  
* \[ \] Keep communication logs

### **Post-Launch**

* \[ \] Gather user feedback  
* \[ \] Monitor performance metrics  
* \[ \] Fix critical bugs immediately  
* \[ \] Plan first iteration  
* \[ \] Celebrate\! 🎉

---

## **📖 FINAL NOTES**

This School Management System is designed to be: ✅ **Production-ready** \- Can deploy immediately after development ✅ **Scalable** \- Grows from 100 to 10,000 students ✅ **Cost-effective** \- $20-65/month for small to medium schools ✅ **User-friendly** \- Intuitive UI for all user types ✅ **Secure** \- Enterprise-grade security implementation ✅ **Maintainable** \- Well-documented codebase ✅ **Extensible** \- Easy to add new features

Start building today. Deploy this week. Scale gradually.

---

## **🔗 USEFUL RESOURCES**

* [React Native Docs](https://reactnative.dev/)  
* [Express.js Guide](https://expressjs.com/)  
* [Sequelize ORM](https://sequelize.org/)  
* [PostgreSQL Docs](https://www.postgresql.org/docs)  
* [Firebase Docs](https://firebase.google.com/docs)  
* [JWT.io](https://jwt.io/)  
* [Railway.app Deploy](https://railway.app/)

---

**Remember**: The best code is the code that gets shipped. Start simple, iterate fast, and always prioritize user value.

Good luck\! 🚀

