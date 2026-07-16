import jwt from "jsonwebtoken";
import User, { IUser } from "../../models/user/User.js";
import { LoginInput, RegisterInput } from "../../validators/auth/auth.validator.js";
import { IAuthResponse } from "../../types/auth.types.js";
import { JwtPayload } from "../../types/jwt.types.js";

export class AuthService {
    static generateToken(user: IUser) {
        const payload: JwtPayload = { id: user._id.toString(), role: user.role };
        return jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: "30d" });
    }


    //register user and issue token
    static async register(userData: RegisterInput): Promise<IAuthResponse> {
        const { name, email, phone, password, role } = userData;

        const userExists = await User.findOne({ email });
        if (userExists) {
            throw new Error("User already exist with this email!");
        }

        const user = await User.create({ name, email, phone, password, role });
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: this.generateToken(user)
        }
    }

    //login user and issue token

    static async login(loginData: LoginInput): Promise<IAuthResponse> {
        const { email, password } = loginData;

        const user = await User.findOne({ email: email });

        if (!user || !await user.comparePassword(password)) {
            throw new Error("Invalid Credential");
        }

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: this.generateToken(user)
        }
    }

    //current user

    static async currentUser(id: string) {
        const user = await User.findOne({ _id: id }).select('-password');

        if (!user) {
            throw new Error("User not Found!");
        }
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
        }
    }

}