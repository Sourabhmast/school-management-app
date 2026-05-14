# **DEPLOYMENT & OPERATIONS MASTER PROMPT**

## **Production Deployment & Maintenance Strategy**

---

## **🚀 DEPLOYMENT OPTIONS (COST-EFFECTIVE)**

### **Option 1: Railway.app (RECOMMENDED \- Easiest)**

#### **Why Railway?**

✅ One-click PostgreSQL deployment  
 ✅ Automatic GitHub integration  
 ✅ Environment variable management  
 ✅ Integrated monitoring  
 ✅ $10/month free credits

#### **Setup Steps**

\# 1\. Create Railway account (railway.app)

\# 2\. Connect GitHub repository

\# 3\. Create PostgreSQL service

\# 4\. Create Node.js service

\# Environment variables to set

DATABASE\_URL=postgresql://...

JWT\_SECRET=your\_secret

FIREBASE\_ADMIN\_KEY=your\_key.json

NODE\_ENV=production

PORT=3000

\# Deploy from GitHub automatically on push

#### **Estimated Monthly Cost**

* PostgreSQL: $7-15  
* Node.js service: $5-10  
* **Total: $12-25/month**

---

### **Option 2: Render.com (FREE TIER AVAILABLE)**

#### **Why Render?**

✅ Free PostgreSQL (2GB)  
 ✅ Free Node.js (auto-sleeps)  
 ✅ GitHub integration  
 ✅ Easy scaling

#### **Setup Steps**

\# 1\. Sign up on render.com

\# 2\. Create PostgreSQL database

\# 3\. Create Web Service from GitHub

\# 4\. Link database to service

\# 5\. Set environment variables

#### **Estimated Monthly Cost**

* PostgreSQL (free): $0 (first 2GB)  
* Node.js (paid): $7/month  
* **Total: $0-7/month**

---

### **Option 3: Heroku \+ Supabase**

#### **Why Heroku?**

✅ Industry standard  
 ✅ Built-in monitoring  
 ✅ Excellent documentation

#### **Why Supabase?**

✅ PostgreSQL \+ Real-time  
 ✅ Free tier: 2 simultaneous connections  
 ✅ REST API built-in

#### **Setup Steps**

\# 1\. Create Supabase project (supabase.com)

\# 2\. Get PostgreSQL connection string

\# 3\. Deploy to Heroku

\# Via Heroku CLI

heroku login

heroku create your-school-app

git push heroku main

\# Set environment variables

heroku config:set DATABASE\_URL=postgresql://...

heroku config:set JWT\_SECRET=your\_secret

#### **Estimated Monthly Cost**

* Heroku Dyno: $7/month  
* Supabase (free tier): $0  
* **Total: $7/month**

---

### **Option 4: AWS (SCALABLE)**

#### **Architecture**

Route 53 (DNS) 

  ↓

CloudFront (CDN)

  ↓

Application Load Balancer

  ↓

EC2 Instances (Auto Scaling)

  ↓

RDS PostgreSQL

  ↓

S3 (File Storage)

  ↓

SQS (Message Queue)

#### **Setup Steps**

\# 1\. Create EC2 instance (Ubuntu 20.04)

\# 2\. Install Node.js, Docker

\# 3\. Set up RDS PostgreSQL database

\# 4\. Configure S3 bucket

\# 5\. Deploy application

\# Using Elastic Beanstalk

eb init

eb create school-management

eb deploy

#### **Estimated Monthly Cost**

* EC2 (t2.micro, free for 1 year): $0 Year 1  
* RDS (db.t2.micro): $10-15  
* S3: $1-5  
* Data transfer: $1-5  
* **Total Year 1: $12-25/month**  
* **Total Year 2+: $25-40/month**

---

## **📋 DEPLOYMENT CHECKLIST**

### **Pre-Deployment (1 week before)**

* \[ \] Code review complete  
* \[ \] All tests passing (\>80% coverage)  
* \[ \] Database migrations tested  
* \[ \] Security audit completed  
* \[ \] Performance testing done  
* \[ \] Documentation updated  
* \[ \] Backup strategy in place  
* \[ \] Rollback plan documented

### **Deployment Day**

* \[ \] Team briefing at 30 mins before  
* \[ \] Create deployment branch  
* \[ \] Deploy to staging first  
* \[ \] Smoke tests on staging  
* \[ \] Team sign-off received  
* \[ \] Production database backup  
* \[ \] Deploy to production  
* \[ \] Monitor logs continuously  
* \[ \] Team on standby

### **Post-Deployment (24-48 hours)**

* \[ \] Monitor error rates  
* \[ \] Check performance metrics  
* \[ \] Gather user feedback  
* \[ \] Document any issues  
* \[ \] Plan next iteration

---

## **🔐 SECURITY HARDENING**

### **HTTPS/SSL Setup**

\# Using Let's Encrypt (Free)

\# Option 1: Railway/Render \- Built-in SSL

\# Option 2: Heroku \- Built-in SSL

\# Option 3: AWS \- AWS Certificate Manager (Free)

\# Manual setup with Nginx

sudo apt-get install certbot nginx python3-certbot-nginx

sudo certbot certonly \--nginx \-d yourdomain.com

### **Environment Secrets Management**

\# NEVER commit secrets to GitHub

\# Use .env.example (no secrets)

DATABASE\_URL=postgresql://user:password@host/db

JWT\_SECRET=your\_secret\_key

FIREBASE\_ADMIN\_KEY=path/to/key.json

\# Deploy secrets via CI/CD or provider dashboard

\# Railway: Settings → Variables

\# Heroku: heroku config:set KEY=value

\# Render: Environment

\# Rotate secrets every 90 days

### **Database Security**

\-- Create restricted user

CREATE USER app\_user WITH PASSWORD 'strong\_password';

GRANT CONNECT ON DATABASE school\_db TO app\_user;

GRANT USAGE ON SCHEMA public TO app\_user;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO app\_user;

\-- Enable SSL connections only

require\_secure\_transport=on (for managed databases)

\-- Regular backups

pg\_dump \-U postgres school\_db \> backup\_$(date \+%Y%m%d).sql

### **API Security**

// backend/src/config/security.js

import helmet from 'helmet';

import rateLimit from 'express-rate-limit';

import mongoSanitize from 'mongo-sanitize';

export const setupSecurity \= (app) \=\> {

  // Security headers

  app.use(helmet());


  // Rate limiting

  const limiter \= rateLimit({

    windowMs: 15 \* 60 \* 1000,

    max: 100,

    message: 'Too many requests'

  });

  app.use('/api/', limiter);


  // More aggressive for auth endpoints

  const authLimiter \= rateLimit({

    windowMs: 60 \* 60 \* 1000, // 1 hour

    max: 5, // 5 login attempts per hour

    skipSuccessfulRequests: true

  });

  app.use('/api/auth/login', authLimiter);


  // Data sanitization

  app.use(mongoSanitize());

};

---

## **📊 MONITORING & LOGGING**

### **Application Monitoring**

#### **Option 1: Sentry (Error Tracking)**

// backend/src/config/sentry.js

import \* as Sentry from "@sentry/node";

Sentry.init({

  dsn: process.env.SENTRY\_DSN,

  environment: process.env.NODE\_ENV,

  tracesSampleRate: 1.0,

});

// Attach error handler

app.use(Sentry.Handlers.errorHandler());

#### **Option 2: New Relic (APM)**

\# Install New Relic agent

npm install newrelic

\# Add to server.js (first line)

require('newrelic');

\# Set environment variable

NEW\_RELIC\_LICENSE\_KEY=your\_key

#### **Option 3: DataDog (Comprehensive)**

\# Install agent

npm install dd-trace

\# Enable tracing

require('dd-trace').init()

### **Log Aggregation**

#### **Winston Logging**

// backend/src/utils/logger.js

import winston from 'winston';

const logger \= winston.createLogger({

  level: process.env.LOG\_LEVEL || 'info',

  format: winston.format.json(),

  transports: \[

    // Console logging

    new winston.transports.Console(),

    

    // File logging

    new winston.transports.File({ filename: 'error.log', level: 'error' }),

    new winston.transports.File({ filename: 'combined.log' })

  \]

});

export default logger;

#### **CloudWatch Logs (AWS)**

\# Install agent

npm install awslogs

\# Configure in server.js

const cloudwatch \= new (require('awslogs')).CloudWatch({

  logGroupName: '/aws/ec2/school-api',

  logStreamName: 'api-logs'

});

### **Health Checks**

// backend/src/routes/health.js

router.get('/health', (req, res) \=\> {

  res.json({

    status: 'healthy',

    uptime: process.uptime(),

    timestamp: new Date(),

    database: 'connected', // Check DB connection

    memory: process.memoryUsage()

  });

});

// Endpoint for load balancer health check

router.get('/ready', async (req, res) \=\> {

  try {

    await db.sequelize.authenticate();

    res.json({ ready: true });

  } catch (error) {

    res.status(503).json({ ready: false, error: error.message });

  }

});

---

## **💾 BACKUP & DISASTER RECOVERY**

### **Automated Backups**

#### **PostgreSQL Backups**

\#\!/bin/bash

\# backup.sh

BACKUP\_DIR="/backups"

DB\_NAME="school\_db"

TIMESTAMP=$(date \+%Y%m%d\_%H%M%S)

\# Full backup

pg\_dump \-U postgres $DB\_NAME | gzip \> $BACKUP\_DIR/backup\_$TIMESTAMP.sql.gz

\# Upload to S3

aws s3 cp $BACKUP\_DIR/backup\_$TIMESTAMP.sql.gz s3://school-backups/

\# Keep only last 30 days

find $BACKUP\_DIR \-name "backup\_\*.sql.gz" \-mtime \+30 \-delete

echo "Backup completed: backup\_$TIMESTAMP.sql.gz"

#### **Automated Schedule (Cron)**

\# Run daily at 2 AM

0 2 \* \* \* /home/ubuntu/backup.sh

\# Run weekly full backup

0 3 \* \* 0 /home/ubuntu/backup-full.sh

#### **S3 Lifecycle Policy**

{

  "Rules": \[

    {

      "Id": "DeleteOldBackups",

      "Status": "Enabled",

      "Prefix": "backups/",

      "Expiration": {

        "Days": 90

      },

      "NoncurrentVersionExpiration": {

        "NoncurrentDays": 30

      }

    }

  \]

}

### **Disaster Recovery Plan**

#### **RTO & RPO**

* **RTO (Recovery Time Objective)**: 4 hours  
* **RPO (Recovery Point Objective)**: 6 hours

#### **Recovery Steps**

\# 1\. Identify issue

\# 2\. Restore from backup

pg\_restore \-U postgres \-d school\_db backup\_20240115\_020000.sql.gz

\# 3\. Verify data integrity

SELECT COUNT(\*) FROM students;

SELECT COUNT(\*) FROM attendance;

\# 4\. Rebuild indexes

REINDEX DATABASE school\_db;

\# 5\. Test application

\# 6\. Notify users

---

## **🔄 CI/CD PIPELINE (GitHub Actions)**

### **Automated Testing & Deployment**

\# .github/workflows/deploy.yml

name: Deploy to Production

on:

  push:

    branches: \[main\]

  pull\_request:

    branches: \[develop\]

jobs:

  test:

    runs-on: ubuntu-latest

    

    services:

      postgres:

        image: postgres:15-alpine

        env:

          POSTGRES\_PASSWORD: postgres

        options: \>-

          \--health-cmd pg\_isready

          \--health-interval 10s

          \--health-timeout 5s

          \--health-retries 5

    steps:

      \- uses: actions/checkout@v3

      

      \- uses: actions/setup-node@v3

        with:

          node-version: '18'

          cache: 'npm'

      

      \- name: Install dependencies

        run: npm ci

      

      \- name: Run tests

        run: npm test \-- \--coverage

      

      \- name: Run linter

        run: npm run lint

      

      \- name: Check security vulnerabilities

        run: npm audit

  deploy:

    needs: test

    runs-on: ubuntu-latest

    if: github.event\_name \== 'push' && github.ref \== 'refs/heads/main'

    

    steps:

      \- uses: actions/checkout@v3

      

      \- name: Deploy to Railway

        run: |

          npm install \-g @railway/cli

          railway up

        env:

          RAILWAY\_TOKEN: ${{ secrets.RAILWAY\_TOKEN }}

      

      \- name: Run smoke tests

        run: npm run test:smoke

        env:

          API\_URL: https://your-api.railway.app

      

      \- name: Notify Slack

        if: success()

        run: |

          curl \-X POST ${{ secrets.SLACK\_WEBHOOK }} \\

            \-H 'Content-Type: application/json' \\

            \-d '{"text":"✅ Production deployment successful"}'

      

      \- name: Notify on failure

        if: failure()

        run: |

          curl \-X POST ${{ secrets.SLACK\_WEBHOOK }} \\

            \-H 'Content-Type: application/json' \\

            \-d '{"text":"❌ Production deployment failed"}'

---

## **📈 PERFORMANCE OPTIMIZATION**

### **Database Query Optimization**

\-- Add indexes

CREATE INDEX idx\_student\_class ON students(class\_id);

CREATE INDEX idx\_attendance\_date ON attendance(attendance\_date);

CREATE INDEX idx\_marks\_student ON marks(student\_id);

\-- Use EXPLAIN to analyze queries

EXPLAIN ANALYZE

SELECT \* FROM students 

WHERE class\_id \= '123' 

ORDER BY roll\_number;

\-- Archive old data

DELETE FROM attendance 

WHERE attendance\_date \< NOW() \- INTERVAL '2 years';

### **API Caching**

// Use Redis for caching

import redis from 'redis';

const client \= redis.createClient(process.env.REDIS\_URL);

export const getCachedStudent \= async (studentId) \=\> {

  const cached \= await client.get(\`student:${studentId}\`);

  if (cached) return JSON.parse(cached);


  const student \= await Student.findByPk(studentId);

  await client.setEx(\`student:${studentId}\`, 3600, JSON.stringify(student));

  return student;

};

### **Query Optimization**

// Bad: Select all fields

const students \= await Student.findAll();

// Good: Select only needed fields

const students \= await Student.findAll({

  attributes: \['id', 'firstName', 'lastName', 'rollNumber'\],

  include: {

    association: 'class',

    attributes: \['id', 'name'\]

  }

});

### **Database Connection Pooling**

// Already configured in database.js

// Sequelize handles automatically

pool: {

  max: 5,

  min: 0,

  acquire: 30000,

  idle: 10000

}

---

## **📱 MOBILE APP DEPLOYMENT**

### **iOS Deployment**

#### **Preparation**

\# 1\. Create Apple Developer account ($99/year)

\# 2\. Create App ID in Apple Developer Console

\# 3\. Create provisioning profile

\# 4\. Create certificate

\# 5\. In Expo

eas build \--platform ios \--auto-submit

\# 6\. View status

eas build:list

#### **Submission**

\# Automatic submission

eas submit \--platform ios

\# Manual submission

\# 1\. Login to App Store Connect

\# 2\. Go to My Apps

\# 3\. Upload build

\# 4\. Fill metadata

\# 5\. Submit for review

#### **Review Checklist**

* App description  
* Keywords  
* Screenshots (5)  
* Privacy policy  
* Support URL  
* Test account (if needed)

### **Android Deployment**

#### **Preparation**

\# 1\. Create Google Play account ($25 one-time)

\# 2\. Create app signing key

\# 3\. Generate signed APK/AAB

eas build \--platform android \--auto-submit

#### **Submission**

\# Automatic submission

eas submit \--platform android

\# Manual submission

\# 1\. Login to Google Play Console

\# 2\. Create app

\# 3\. Fill store listing

\# 4\. Upload AAB

\# 5\. Set pricing

\# 6\. Publish

#### **Requirements**

* App title  
* Description (max 80 chars)  
* Short description  
* Screenshots (min 5\)  
* Feature graphic (1024x500)  
* Privacy policy  
* Support email  
* Categorization

---

## **🔔 NOTIFICATION SETUP**

### **Twilio SMS Service**

// backend/src/services/smsService.js

import twilio from 'twilio';

const client \= twilio(

  process.env.TWILIO\_ACCOUNT\_SID,

  process.env.TWILIO\_AUTH\_TOKEN

);

export const sendSMS \= (to, message) \=\> {

  return client.messages.create({

    body: message,

    from: process.env.TWILIO\_PHONE\_NUMBER,

    to: to

  });

};

### **Email Service (SendGrid)**

// backend/src/services/emailService.js

import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID\_API\_KEY);

export const sendEmail \= (to, subject, html) \=\> {

  return sgMail.send({

    to,

    from: process.env.EMAIL\_FROM,

    subject,

    html

  });

};

---

## **📞 SUPPORT & MAINTENANCE**

### **SLA Definition**

* **Critical Issues**: Response in 1 hour, Resolution in 4 hours  
* **High Priority**: Response in 4 hours, Resolution in 24 hours  
* **Medium Priority**: Response in 24 hours, Resolution in 72 hours  
* **Low Priority**: Response in 72 hours, Resolution in 1 week

### **On-Call Rotation**

Week 1: Engineer A

Week 2: Engineer B

Week 3: Engineer C

Week 4: Engineer D

Escalation:

\- Level 1: On-call engineer

\- Level 2: Tech lead

\- Level 3: CTO

### **Post-Mortem Process**

1. Incident occurs → Create incident ticket  
2. Investigation → Document findings  
3. Root cause analysis  
4. Action items → Assign owners  
5. Follow-up → Verify fixes  
6. Document learnings

---

## **📊 MONITORING DASHBOARD**

### **Key Metrics to Track**

* API uptime (Target: 99.9%)  
* API response time (Target: \<200ms p95)  
* Error rate (Target: \<0.1%)  
* Database query time (Target: \<100ms)  
* Disk usage (Alert: \>80%)  
* Memory usage (Alert: \>85%)  
* CPU usage (Alert: \>70%)

### **Alert Thresholds**

CRITICAL:

\- API down (uptime \< 90%)

\- Error rate \> 5%

\- Response time \> 5s

HIGH:

\- CPU \> 80%

\- Memory \> 80%

\- Disk \> 90%

MEDIUM:

\- API slow (response time \> 1s)

\- Error rate \> 1%

\- Database query slow (\> 500ms)

---

## **🎯 SCALING STRATEGY**

### **Phase 1 (0-500 students)**

* Single PostgreSQL instance  
* Single API server  
* Local file storage  
* Simple CDN

### **Phase 2 (500-5000 students)**

* PostgreSQL with read replicas  
* Load-balanced API servers  
* Redis caching layer  
* S3 file storage  
* CloudFront CDN

### **Phase 3 (5000+ students)**

* PostgreSQL with automatic failover  
* Horizontal scaling (10+ API servers)  
* Redis cluster  
* Dedicated file service  
* Global CDN  
* Microservices architecture

---

## **📋 FINAL DEPLOYMENT CHECKLIST**

Before going live:

* \[ \] Database migrations tested  
* \[ \] All endpoints documented  
* \[ \] Error handling implemented  
* \[ \] Logging configured  
* \[ \] Monitoring set up  
* \[ \] Backups automated  
* \[ \] Security hardened  
* \[ \] Performance tested  
* \[ \] Load testing passed  
* \[ \] Disaster recovery tested  
* \[ \] Team trained  
* \[ \] Documentation complete  
* \[ \] Support process defined  
* \[ \] Post-launch plan ready

This deployment guide ensures production-ready, secure, and scalable deployment of the School Management System.

Remember: **Always test in staging first. Never deploy on Friday afternoon.** 🚀

