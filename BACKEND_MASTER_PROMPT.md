# **BACKEND DEVELOPMENT MASTER PROMPT**

## **Node.js \+ Express \+ PostgreSQL API Server**

---

## **🎯 BACKEND ARCHITECTURE**

### **Core Principles**

1. **RESTful API Design**: Standard HTTP methods & status codes  
2. **Separation of Concerns**: Routes → Controllers → Services  
3. **Database Optimization**: Indexes, query optimization, connection pooling  
4. **Error Handling**: Centralized error handler with meaningful messages  
5. **Security**: Input validation, SQL injection prevention, rate limiting

---

## **📁 PROJECT STRUCTURE (FINAL)**

backend/  
├── src/  
│   ├── config/  
│   │   ├── database.js          \# Sequelize setup  
│   │   ├── firebase.js          \# Firebase config  
│   │   └── email.js             \# Email service config  
│   │  
│   ├── models/  
│   │   ├── User.js              \# User model  
│   │   ├── Student.js           \# Student model  
│   │   ├── Teacher.js           \# Teacher model  
│   │   ├── Class.js             \# Class model  
│   │   ├── Attendance.js        \# Attendance record  
│   │   ├── Grade.js             \# Student grades  
│   │   ├── Assignment.js        \# Assignment model  
│   │   ├── Fee.js               \# Fee structure  
│   │   ├── Payment.js           \# Payment record  
│   │   ├── Notification.js      \# Notification model  
│   │   ├── Announcement.js      \# Announcement model  
│   │   └── index.js             \# Export all models  
│   │  
│   ├── routes/  
│   │   ├── auth.js              \# Authentication endpoints  
│   │   ├── users.js             \# User CRUD  
│   │   ├── students.js          \# Student management  
│   │   ├── teachers.js          \# Teacher management  
│   │   ├── classes.js           \# Class management  
│   │   ├── attendance.js        \# Attendance endpoints  
│   │   ├── grades.js            \# Grade management  
│   │   ├── assignments.js       \# Assignment endpoints  
│   │   ├── fees.js              \# Fee management  
│   │   ├── payments.js          \# Payment endpoints  
│   │   ├── notifications.js     \# Notification endpoints  
│   │   ├── announcements.js     \# Announcement endpoints  
│   │   ├── reports.js           \# Report generation  
│   │   ├── dashboard.js         \# Dashboard metrics  
│   │   └── index.js             \# Centralized routes  
│   │  
│   ├── controllers/  
│   │   ├── authController.js    \# Auth business logic  
│   │   ├── userController.js    \# User operations  
│   │   ├── studentController.js \# Student operations  
│   │   ├── classController.js   \# Class operations  
│   │   ├── attendanceController.js  
│   │   ├── gradeController.js  
│   │   ├── feeController.js  
│   │   ├── paymentController.js  
│   │   ├── reportController.js  
│   │   └── dashboardController.js  
│   │  
│   ├── middleware/  
│   │   ├── auth.js              \# JWT verification  
│   │   ├── authorize.js         \# Role authorization  
│   │   ├── validation.js        \# Input validation  
│   │   ├── errorHandler.js      \# Error handling  
│   │   ├── logging.js           \# Request logging  
│   │   └── rateLimiter.js       \# Rate limiting  
│   │  
│   ├── services/  
│   │   ├── emailService.js      \# Email sending  
│   │   ├── smsService.js        \# SMS notifications  
│   │   ├── paymentService.js    \# Payment gateway  
│   │   ├── fileService.js       \# File upload/download  
│   │   ├── reportService.js     \# Report generation  
│   │   ├── notificationService.js  
│   │   └── redisService.js      \# Caching  
│   │  
│   ├── utils/  
│   │   ├── constants.js         \# App constants  
│   │   ├── validators.js        \# Validation functions  
│   │   ├── helpers.js           \# Helper functions  
│   │   ├── dateUtils.js         \# Date operations  
│   │   ├── fileUpload.js        \# Multer config  
│   │   └── logger.js            \# Logging setup  
│   │  
│   ├── migrations/  
│   │   ├── 001\_create\_users.js  
│   │   ├── 002\_create\_students.js  
│   │   ├── 003\_create\_classes.js  
│   │   └── run.js               \# Migration runner  
│   │  
│   ├── seeds/  
│   │   ├── seedUsers.js  
│   │   ├── seedClasses.js  
│   │   └── seed.js              \# Master seed file  
│   │  
│   └── server.js                \# Express app entry point  
│  
├── tests/  
│   ├── unit/  
│   │   ├── controllers/  
│   │   ├── services/  
│   │   └── utils/  
│   ├── integration/  
│   │   ├── auth.test.js  
│   │   ├── students.test.js  
│   │   └── attendance.test.js  
│   └── fixtures/  
│       └── mockData.js  
│  
├── scripts/  
│   ├── deploy.sh  
│   ├── backup.sh  
│   └── init-db.sh  
│  
├── Dockerfile  
├── docker-compose.yml  
├── .env.example  
├── .eslintrc.json  
├── jest.config.js  
├── package.json  
└── README.md

---

## **🔐 AUTHENTICATION FLOW (DETAILED)**

### **JWT Strategy**

// Token Structure  
{  
  userId: "uuid",  
  email: "user@school.com",  
  role: "admin|teacher|student|parent",  
  schoolId: "uuid",  
  iat: 1234567890,  
  exp: 1234654290  // 30 days  
}

// Refresh Token (Same payload, 90 days exp)

### **Implementation Steps**

1. User submits email \+ password  
2. Hash password with bcryptjs (10 rounds)  
3. Compare with database hash  
4. Generate JWT with user info  
5. Return token \+ refresh token  
6. Client stores token in secure storage  
7. Send token in Authorization header for every API call  
8. Middleware verifies token on each request

### **Token Refresh Flow**

Client sends expired token → 401 response  
Client sends refresh token to /auth/refresh  
Server validates refresh token  
Returns new JWT \+ new refresh token  
Client retries original request with new token

---

## **📊 API ENDPOINT SPECIFICATION**

### **Authentication Endpoints**

POST /api/auth/register  
  \- Body: { email, password, firstName, lastName, role }  
  \- Response: { success, token, refreshToken, user }

POST /api/auth/login  
  \- Body: { email, password }  
  \- Response: { success, token, refreshToken, user }

POST /api/auth/refresh  
  \- Body: { refreshToken }  
  \- Response: { success, token, refreshToken }

POST /api/auth/logout  
  \- Headers: { Authorization: "Bearer token" }  
  \- Response: { success }

GET /api/auth/verify  
  \- Headers: { Authorization: "Bearer token" }  
  \- Response: { success, user }

### **User Management Endpoints**

GET /api/users  
  \- Query: { role, status, page, limit }  
  \- Response: { success, data: \[users\], pagination }

GET /api/users/:id  
  \- Response: { success, data: user }

POST /api/users  
  \- Body: { email, password, firstName, lastName, role, phone }  
  \- Response: { success, data: user }

PUT /api/users/:id  
  \- Body: { firstName, lastName, phone, profileImage }  
  \- Response: { success, data: user }

DELETE /api/users/:id  
  \- Response: { success }

POST /api/users/bulk-import  
  \- Body: FormData with CSV file  
  \- Response: { success, imported: count, errors: \[\] }

### **Student Endpoints**

GET /api/students  
  \- Query: { classId, status, page, limit }  
  \- Response: { success, data: \[students\], pagination }

GET /api/students/:id  
  \- Response: { success, data: student }

POST /api/students  
  \- Body: { userId, rollNumber, classId, dateOfBirth, gender, parentPhone, guardianName }  
  \- Response: { success, data: student }

PUT /api/students/:id  
  \- Body: { rollNumber, classId, parentPhone, guardianName, address }  
  \- Response: { success, data: student }

DELETE /api/students/:id  
  \- Response: { success }

GET /api/students/:id/attendance  
  \- Query: { month, year }  
  \- Response: { success, data: { attendance: \[records\], percentage } }

GET /api/students/:id/grades  
  \- Query: { term, academicYear }  
  \- Response: { success, data: \[grades\] }

GET /api/students/:id/fees  
  \- Response: { success, data: { pending, paid, total } }

### **Attendance Endpoints**

POST /api/attendance  
  \- Body: { classId, date, records: \[{ studentId, status }\] }  
  \- Response: { success, marked: count }

GET /api/attendance  
  \- Query: { classId, date, studentId, month, year }  
  \- Response: { success, data: \[records\] }

GET /api/attendance/report/:classId  
  \- Query: { month, year }  
  \- Response: { success, data: { classReport, studentReports: \[\] } }

PUT /api/attendance/:id  
  \- Body: { status }  
  \- Response: { success, data: record }

DELETE /api/attendance/:id  
  \- Response: { success }

### **Grade Endpoints**

POST /api/grades/assessment  
  \- Body: { classId, subjectId, name, maxMarks, date }  
  \- Response: { success, data: assessment }

POST /api/grades  
  \- Body: { assessmentId, marks: \[{ studentId, marks }\] }  
  \- Response: { success, uploaded: count }

GET /api/grades/:studentId  
  \- Query: { classId, term, academicYear }  
  \- Response: { success, data: \[grades\] }

GET /api/grades/report-card/:studentId  
  \- Query: { term, academicYear }  
  \- Response: { success, data: reportCard }

POST /api/grades/export-report-cards  
  \- Body: { classId, academicYear, term }  
  \- Response: { success, fileUrl }

### **Fee Endpoints**

GET /api/fees  
  \- Query: { classId, academicYear, status }  
  \- Response: { success, data: \[fees\] }

POST /api/fees/structure  
  \- Body: { classId, academicYear, amount, dueDate }  
  \- Response: { success, data: feeStructure }

POST /api/fees/generate-invoices  
  \- Body: { classId, month, academicYear }  
  \- Response: { success, generated: count }

GET /api/fees/:studentId  
  \- Response: { success, data: { pending, paid, invoices: \[\] } }

POST /api/fees/send-reminder  
  \- Body: { studentId, invoiceId }  
  \- Response: { success, sent: true }

### **Payment Endpoints**

POST /api/payments  
  \- Body: { invoiceId, amount, mode, reference }  
  \- Response: { success, data: payment, receipt }

GET /api/payments/:invoiceId  
  \- Response: { success, data: \[payments\] }

GET /api/payments/verify/:transactionId  
  \- Response: { success, data: payment }

POST /api/payments/online/initiate  
  \- Body: { invoiceId, amount, returnUrl }  
  \- Response: { success, paymentUrl }

POST /api/payments/online/verify  
  \- Body: { orderId, paymentId, signature }  
  \- Response: { success, data: payment }

### **Notification Endpoints**

POST /api/notifications  
  \- Body: { title, message, userId, type }  
  \- Response: { success, data: notification }

GET /api/notifications  
  \- Query: { page, limit }  
  \- Response: { success, data: \[notifications\], unreadCount }

PUT /api/notifications/:id/read  
  \- Response: { success }

DELETE /api/notifications/:id  
  \- Response: { success }

POST /api/notifications/send-bulk  
  \- Body: { title, message, recipients: \[userIds\] }  
  \- Response: { success, sent: count }

### **Report Endpoints**

GET /api/reports/attendance  
  \- Query: { classId, month, year }  
  \- Response: { success, data: report, fileUrl }

GET /api/reports/academic-performance  
  \- Query: { classId, academicYear, term }  
  \- Response: { success, data: report }

GET /api/reports/fee-collection  
  \- Query: { academicYear, month }  
  \- Response: { success, data: report, fileUrl }

GET /api/reports/enrollment  
  \- Query: { academicYear }  
  \- Response: { success, data: report }

POST /api/reports/export  
  \- Body: { type, format, filters }  
  \- Response: { success, fileUrl }

### **Dashboard Endpoints**

GET /api/dashboard/metrics  
  \- Response: {   
      success,   
      data: {  
        totalStudents,  
        totalTeachers,  
        totalClasses,  
        attendanceToday,  
        feesCollected,  
        feesPending,  
        recentActivities: \[\]  
      }  
    }

GET /api/dashboard/teacher  
  \- Response: { success, data: { myClasses, todayAttendance, pendingAssignments } }

GET /api/dashboard/student  
  \- Response: { success, data: { attendance, grades, assignments, feeStatus } }

---

## **🔒 MIDDLEWARE IMPLEMENTATION**

### **Authentication Middleware**

export const verifyToken \= (req, res, next) \=\> {  
  const token \= req.headers.authorization?.split(' ')\[1\];  
  if (\!token) return res.status(401).json({ message: 'No token' });  
    
  try {  
    const decoded \= jwt.verify(token, process.env.JWT\_SECRET);  
    req.user \= decoded;  
    next();  
  } catch (error) {  
    res.status(401).json({ message: 'Invalid token' });  
  }  
};

### **Authorization Middleware**

export const authorize \= (...roles) \=\> {  
  return (req, res, next) \=\> {  
    if (\!roles.includes(req.user.role)) {  
      return res.status(403).json({ message: 'Forbidden' });  
    }  
    next();  
  };  
};

### **Validation Middleware**

export const validateRequest \= (schema) \=\> {  
  return (req, res, next) \=\> {  
    const { error, value } \= schema.validate(req.body);  
    if (error) {  
      return res.status(400).json({ message: error.details\[0\].message });  
    }  
    req.body \= value;  
    next();  
  };  
};

### **Rate Limiting**

const limiter \= rateLimit({  
  windowMs: 15 \* 60 \* 1000,  
  max: 100,  
  message: 'Too many requests'  
});

// Apply to sensitive endpoints  
app.post('/api/auth/login', limiter, ...);

---

## **💾 DATABASE OPERATIONS**

### **Query Optimization**

// Bad: N+1 query problem  
const students \= await Student.findAll();  
for (let student of students) {  
  const attendance \= await Attendance.findAll({ where: { studentId: student.id } });  
}

// Good: Use include/join  
const students \= await Student.findAll({  
  include: {  
    association: 'attendance',  
    where: { month: 'January' }  
  }  
});

### **Indexing Strategy**

// Database indexes (add to migrations)  
// Students table  
CREATE INDEX idx\_student\_rollnumber ON students(roll\_number);  
CREATE INDEX idx\_student\_class ON students(class\_id);  
CREATE INDEX idx\_student\_status ON students(status);

// Attendance table  
CREATE INDEX idx\_attendance\_student\_date ON attendance(student\_id, date);  
CREATE INDEX idx\_attendance\_class\_date ON attendance(class\_id, date);

// Marks table  
CREATE INDEX idx\_marks\_student ON marks(student\_id);  
CREATE INDEX idx\_marks\_assessment ON marks(assessment\_id);

### **Connection Pooling**

// Sequelize automatically handles pooling  
// Configure in database.js  
pool: {  
  max: 5,           // Max connections  
  min: 0,           // Min connections  
  acquire: 30000,   // Acquire timeout  
  idle: 10000       // Idle timeout  
}

---

## **📧 EMAIL SERVICE IMPLEMENTATION**

### **Nodemailer Configuration**

import nodemailer from 'nodemailer';

const transporter \= nodemailer.createTransport({  
  service: process.env.EMAIL\_SERVICE || 'gmail',  
  auth: {  
    user: process.env.EMAIL\_USER,  
    pass: process.env.EMAIL\_PASSWORD  
  }  
});

export const sendEmail \= async (to, subject, html) \=\> {  
  return transporter.sendMail({  
    from: process.env.EMAIL\_FROM,  
    to,  
    subject,  
    html  
  });  
};

### **Email Templates**

// Invoice email  
const invoiceTemplate \= (studentName, amount, dueDate) \=\> \`  
  \<h1\>Fee Invoice\</h1\>  
  \<p\>Dear Parent,\</p\>  
  \<p\>Your ward \<strong\>${studentName}\</strong\> has an outstanding fee of ₹${amount}.\</p\>  
  \<p\>Due Date: ${dueDate}\</p\>  
  \<p\>Please pay at your earliest convenience.\</p\>  
\`;

// Attendance alert  
const attendanceTemplate \= (studentName, attendance) \=\> \`  
  \<h1\>Low Attendance Alert\</h1\>  
  \<p\>Dear Parent,\</p\>  
  \<p\>${studentName}'s attendance is ${attendance}%, which is below 85%.\</p\>  
\`;

---

## **📱 PUSH NOTIFICATION SETUP**

### **Firebase Cloud Messaging (FCM)**

import admin from 'firebase-admin';

export const sendPushNotification \= async (deviceToken, title, body, data) \=\> {  
  const message \= {  
    notification: { title, body },  
    data,  
    token: deviceToken  
  };

  return admin.messaging().send(message);  
};

---

## **🔄 BACKGROUND JOBS**

### **Implementation with Bull Queue**

import Queue from 'bull';

const attendanceQueue \= new Queue('attendance', process.env.REDIS\_URL);

// Send attendance reminders daily at 8 AM  
attendanceQueue.process('send-reminder', async (job) \=\> {  
  // Send notifications to teachers  
  // Send SMS to parents  
});

// Schedule job  
attendanceQueue.add(  
  { classId: 'class-1' },  
  { repeat: { cron: '0 8 \* \* 1-5' } }  
);

---

## **🧪 TESTING STRATEGY**

### **Unit Tests Example**

describe('Grade Controller', () \=\> {  
  it('should upload marks successfully', async () \=\> {  
    const req \= {  
      body: {  
        assessmentId: 'test-id',  
        marks: \[{ studentId: 'student-1', marks: 85 }\]  
      }  
    };  
      
    const res \= {  
      json: jest.fn()  
    };

    await uploadMarks(req, res);  
      
    expect(res.json).toHaveBeenCalledWith({  
      success: true,  
      uploaded: 1  
    });  
  });  
});

### **Integration Tests**

describe('Attendance API', () \=\> {  
  it('should mark attendance for entire class', async () \=\> {  
    const response \= await request(app)  
      .post('/api/attendance')  
      .set('Authorization', \`Bearer ${token}\`)  
      .send({  
        classId: 'class-1',  
        date: '2024-01-15',  
        records: \[  
          { studentId: 'student-1', status: 'present' }  
        \]  
      });

    expect(response.status).toBe(200);  
    expect(response.body.success).toBe(true);  
  });  
});

---

## **🚀 DEPLOYMENT CONSIDERATIONS**

### **Environment Variables**

NODE\_ENV=production  
DATABASE\_URL=postgresql://...  
JWT\_SECRET=long\_random\_string\_min\_32\_chars  
FIREBASE\_ADMIN\_KEY=/path/to/key.json  
EMAIL\_SERVICE=gmail|sendgrid|mailgun  
EMAIL\_USER=your\_email@gmail.com  
EMAIL\_PASSWORD=app\_specific\_password  
REDIS\_URL=redis://localhost:6379  
PORT=3000  
CORS\_ORIGIN=https://yourdomain.com  
PAYMENT\_GATEWAY=razorpay  
PAYMENT\_KEY\_ID=your\_key  
PAYMENT\_KEY\_SECRET=your\_secret

### **Production Checklist**

* \[ \] Enable HTTPS  
* \[ \] Set secure CORS origins  
* \[ \] Use environment variables for secrets  
* \[ \] Enable request logging  
* \[ \] Set up error monitoring (Sentry)  
* \[ \] Configure database backups  
* \[ \] Enable rate limiting on production  
* \[ \] Use connection pooling  
* \[ \] Set up health checks  
* \[ \] Enable GZIP compression

### **Docker Setup**

FROM node:18-alpine  
WORKDIR /app  
COPY package\*.json ./  
RUN npm ci \--only=production  
COPY src ./src  
EXPOSE 3000  
CMD \["npm", "start"\]

---

## **📊 MONITORING & LOGGING**

### **Logging Setup**

import winston from 'winston';

const logger \= winston.createLogger({  
  level: process.env.LOG\_LEVEL || 'info',  
  format: winston.format.json(),  
  transports: \[  
    new winston.transports.File({ filename: 'error.log', level: 'error' }),  
    new winston.transports.File({ filename: 'combined.log' })  
  \]  
});

// Log all API requests  
app.use((req, res, next) \=\> {  
  logger.info(\`${req.method} ${req.path}\`, { ip: req.ip });  
  next();  
});

### **Error Tracking (Sentry)**

import \* as Sentry from "@sentry/node";

Sentry.init({ dsn: process.env.SENTRY\_DSN });  
app.use(Sentry.Handlers.errorHandler());

---

This backend master prompt provides everything needed to build a robust, scalable, secure School Management API.

**Key Takeaways:** ✅ RESTful API design ✅ Comprehensive authentication & authorization ✅ Optimized database queries ✅ Proper error handling ✅ Email & notification services ✅ Complete test coverage ✅ Production-ready deployment

Start with the core endpoints, then expand methodically.

