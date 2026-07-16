import express, { Request, Response } from "express";
import cors from "cors";
import authRoutes from "./routes/auth/auth.routes.js";


const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req: Request, res: Response) => {
    return res.send('JobMatch API is running');
});

export default app;

