import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRouter from './routers/userRouter.js';
import connectDB from './database/db.js';
import authRouter from './routers/authRouter.js';
import teacherRouter from './routers/teacherRouter.js';
import studentRouter from './routers/studentRouter.js';
import principalRouter from './routers/principalRouter.js';
import accountantRouter from './routers/accountantRouter.js'

dotenv.config({ path: "./config/config.env" });

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "DELETE"],
    credentials: true
}));

app.use("/", userRouter)
app.use("/auth", authRouter)
app.use("/teacher", teacherRouter)
app.use("/student", studentRouter)
app.use("/principal", principalRouter)
app.use("/accountant", accountantRouter)

connectDB()

export default app;
