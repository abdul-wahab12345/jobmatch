import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwt.types.js";


export const authGaurd = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
        req.user = { id: decodedToken.id, role: decodedToken.role };
        next();
    } catch (error: any) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

};