import * as dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { poolPromise } from "./dataBase/db.js";
import employeeRoutes from './routes/employeeRoute.js'
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import moduleRoutes from './routes/moduleRoutes.js';
import sprintRoutes from './routes/sprintRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import projectTaskRoutes from './routes/projectTaskDetailsRoute.js';
import employeeTaskRoutes from './routes/employee/employeeRoutes.js'
dotenv.config();

const app = express();
app.use(cors())

// Increase payload size limit and handle both JSON and form data
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cookieParser());
app.use(morgan("dev"));

// Routes
app.use('/employees', employeeRoutes);
app.use('/auth', authRoutes);
app.use('/projects', projectRoutes);
app.use('/modules', moduleRoutes);
app.use('/sprints', sprintRoutes);
app.use('/tasks', taskRoutes);
app.use('/projectTaskDetails/project', projectTaskRoutes);
app.use('/getEmployeeTask', employeeTaskRoutes);

// Connect to DB and start server only if successful
const startServer = async () => {
  try {
    await poolPromise; // Wait for DB connection
    const port = process.env.PORT || 1433;
    app.listen(port, () => {
      console.log(`✅ Server running on PORT ${port}...`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database:", error);
    process.exit(1); // Exit the app if DB connection fails
  }
};

startServer();
