import { Request, Response, NextFunction } from "express";
import { ZodType, ZodError } from "zod";

export const validate = (schema: ZodType) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        try {
            schema.parse(req.body);
            next();

        } catch (error: any) {
            if (error instanceof ZodError) {
                res.status(400).json(
                    {
                        message: "Validation Failed",
                        errors: error.issues.map((e: any) => ({ field: e.path[0], message: e.message }))
                    });
                return;
            }
            next(error);
        }
    };
};