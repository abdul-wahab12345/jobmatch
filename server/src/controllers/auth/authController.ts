import { Request, Response } from "express";
import { AuthService } from "../../services/auth/auth.service.js";

export class authController {

    //register user
    static async register(req: Request, res: Response) {
        try {
            const result = await AuthService.register(req.body);
            res.status(201).json(result);
        } catch (error: any) {
            res.status(400).json({ message: error.message })
        }
    }

    //login user
    static async login(req: Request, res: Response) {
        try {
            const result = await AuthService.login(req.body);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(400).json({ message: error.message })
        }
    }

    //current user

    static async getCurrentUser(req: Request, res: Response) {
        try {
            const user = await AuthService.currentUser(req.user!.id);
            res.status(200).json(user);
        } catch (error: any) {
            res.status(400).json({ message: error.message })
        }
    }
}
