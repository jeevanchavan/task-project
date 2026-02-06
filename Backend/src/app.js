import express from 'express'
import cors from 'cors'

import authRoutes from './routes/auth.routes.js'
import authMiddleware from './middleware/auth.middleware.js'
import taskRoutes from './routes/task.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes);
app.use("/api/tasks",taskRoutes)


app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});

export default app;