import express from 'express';
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date(),
    memory: process.memoryUsage(),
    node_env: process.env.NODE_ENV
  });
});

router.get('/ready', async (req, res) => {
  try {
    // Check DB connection logic would go here
    // e.g., await db.sequelize.authenticate();
    res.json({ ready: true });
  } catch (error) {
    res.status(503).json({ ready: false, error: error.message });
  }
});

export default router;
