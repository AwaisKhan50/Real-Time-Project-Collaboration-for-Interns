import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from '../src/routes/authRoutes.js'
import projectRoutes from '../src/routes/projectRoutes.js'
import taskRoutes from '../src/routes/taskRoutes.js'
import milestoneRoutes from '../src/routes/milestoneRoutes.js'
import dashboardRoutes from '../src/routes/dashboardRoutes.js'



const app = express();


app.use(
  cors({
    origin: 'http://localhost:5173', // 👈 Your Vite frontend URL
  credentials: true,               // 👈 Allow cookies to be sent/received
  optionsSuccessStatus: 200
  })
);

app.use(
  express.json()
);

app.use(
  cookieParser()
);


app.get(
  "/",
  (req, res) => {
    res.send(
      "Project Collaboration API Running"
    );
  }
);


app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/projects",
  projectRoutes
);

app.use(
  "/api/tasks",
  taskRoutes
);

app.use(
  "/api/milestones",
  milestoneRoutes
);
app.use(
  "/api/dashboard",
  dashboardRoutes
);


export default app;