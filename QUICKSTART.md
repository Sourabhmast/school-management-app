# QUICK START GUIDE
## Get up and running in 15 minutes

---

## ⚡ 5-Minute Setup

### Prerequisites
```bash
# Check you have these installed
node --version          # Should be v16+
npm --version          # Should be v7+
docker --version       # For local development
git --version          # For version control

# If not, install from:
# Node.js: https://nodejs.org
# Docker: https://docker.com
```

### Clone & Setup
```bash
# 1. Clone the repository
git clone https://github.com/Sourabhmast/school-management-app.git
cd school-management-app

# 2. Create environment files
cp backend/.env.example backend/.env
cp mobile/.env.example mobile/.env

# 3. Start local services with Docker
docker-compose up -d

# 4. Install dependencies
cd backend && npm install
cd ../mobile && npm install
```

### Run Locally
```bash
# Terminal 1: Start Backend API
cd backend
npm run dev
# Should log: "✅ Database connected" and "🚀 API running on port 3000"

# Terminal 2: Start Mobile App
cd mobile
npm start
# Scan QR code with Expo Go app on your phone

# Terminal 3: Monitor logs
docker-compose logs -f
```

---

## 🎯 Quick API Test

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@school.com",
    "password": "password123"
  }'

# Response: { "success": true, "token": "eyJhbGc..." }
```

### Get Dashboard Metrics
```bash
curl -X GET http://localhost:3000/api/dashboard/metrics \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📁 Key Files to Know

### Backend Entry Point
```
backend/src/server.js          - Main API server
backend/src/routes/            - All API endpoints
backend/src/models/            - Database models
backend/.env                   - Configuration
```

### Mobile Entry Point
```
mobile/src/App.js              - Root component
mobile/src/screens/            - All screens
mobile/src/redux/              - State management
mobile/app.json                - App configuration
```

### Configuration
```
docker-compose.yml             - Local dev services
.env files                      - Secrets (never commit)
```

---

## 🚀 First Feature Development

### Add a New API Endpoint

#### 1. Create Database Model
```javascript
// backend/src/models/Announcement.js
import { DataTypes } from 'sequelize';

export const defineAnnouncementModel = (sequelize) => {
  return sequelize.define('Announcement', {
    id: { type: DataTypes.UUID, primaryKey: true },
    title: DataTypes.STRING,
    content: DataTypes.TEXT,
    createdBy: DataTypes.UUID
  });
};
```

#### 2. Create Route
```javascript
// backend/src/routes/announcements.js
import express from 'express';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, async (req, res) => {
  // List announcements
});

router.post('/', verifyToken, async (req, res) => {
  // Create announcement
});

export default router;
```

#### 3. Add to Server
```javascript
// backend/src/server.js
import announcementRoutes from './routes/announcements.js';
app.use('/api/announcements', verifyToken, announcementRoutes);
```

#### 4. Create Mobile Screen
```javascript
// mobile/src/screens/AnnouncementsScreen.js
import React, { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export default function AnnouncementsScreen() {
  const dispatch = useDispatch();
  const { announcements } = useSelector(state => state.announcements);

  useEffect(() => {
    dispatch(fetchAnnouncements());
  }, []);

  return (
    <FlatList
      data={announcements}
      renderItem={({ item }) => (
        <AnnouncementCard announcement={item} />
      )}
    />
  );
}
```

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend && npm test

# Mobile tests
cd mobile && npm test

# Watch mode (auto-run on changes)
npm test -- --watch

# Coverage report
npm test -- --coverage
```

---

## 🐛 Common Issues & Solutions

### Issue: "PostgreSQL connection failed"
```bash
# Solution: Check docker is running
docker ps

# If postgres isn't running
docker-compose restart postgres

# Check logs
docker logs school_db
```

### Issue: "Module not found"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Port 3000 already in use"
```bash
# Find what's using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Issue: "Expo connection error"
```bash
# Solution: Clear cache and restart
cd mobile
npm start -- --clear

# If still not working, try:
expo prebuild --clean
```

---

## 📝 Git Workflow

### Create a Feature Branch
```bash
# 1. Start from develop branch
git checkout develop
git pull origin develop

# 2. Create feature branch
git checkout -b feature/add-announcements

# 3. Make changes and commit
git add .
git commit -m "feat: add announcements system"

# 4. Push to GitHub
git push origin feature/add-announcements

# 5. Create Pull Request on GitHub
# Wait for review and merge
```

### Commit Message Format
```
feat: Add new feature          # New feature
fix: Fix a bug                 # Bug fix
docs: Update README            # Documentation
refactor: Improve code         # Code improvement
test: Add unit tests           # Tests
chore: Update dependencies     # Maintenance
```

---

## 🔍 Debugging Tips

### Backend Debugging
```javascript
// Add console logs
console.log('User:', user);
console.log('Database query:', query);

// Use debugger
node --inspect-brk src/server.js
# Then open chrome://inspect

// Check logs
docker logs school_backend

// Run single test
npm test -- attendanceController.test.js
```

### Mobile Debugging
```javascript
// React Native debugger
npm install -g react-native-debugger

// Redux DevTools
import { composeWithDevTools } from 'redux-devtools-extension';

// Check network requests
Network tab in Expo Developer Menu

// View console
Ctrl+M (Android) or Cmd+D (iOS)
```

### Database Debugging
```bash
# Connect to database
docker exec -it school_db psql -U school_user -d school_db

# Common queries
\dt                    # List tables
SELECT * FROM users;   # View data
\d users              # Describe table

# Check logs
docker logs school_db
```

---

## 📚 Learning Resources

### Must-Read Docs
- [React Native Docs](https://reactnative.dev)
- [Express.js Guide](https://expressjs.com)
- [Sequelize ORM](https://sequelize.org)
- [Redux Toolkit](https://redux-toolkit.js.org)

### Tutorials to Watch
- [Node.js REST API Course](https://www.youtube.com/watch?v=SccSCuHhOw0)
- [React Native Tutorial](https://www.youtube.com/watch?v=ZBrP9lfvYvs)
- [PostgreSQL Basics](https://www.youtube.com/watch?v=qw--VYLvj8c)

---

## ✅ Next Steps After Setup

1. **Explore the Code**
   - Read through backend routes
   - Check mobile screen structure
   - Understand Redux store setup

2. **Make Your First Change**
   - Modify a screen UI
   - Change an API response
   - Add a console log

3. **Create a Feature**
   - Follow "First Feature Development" above
   - Test it locally
   - Commit and push

4. **Deploy to Staging**
   - Follow deployment guide
   - Test on staging server
   - Prepare for production

---

## 🚀 Ready to Code?

You now have a fully functional local environment. Start building! 

**Pro Tips:**
- ✅ Always create a branch for new work
- ✅ Write tests as you code
- ✅ Commit often with clear messages
- ✅ Ask questions in GitHub Issues
- ✅ Read the full documentation before deploying

Happy coding! 🎉
