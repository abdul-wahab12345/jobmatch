import { Role } from "../constants/roles.js";

export interface IAuthResponse {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: Role;
    token: string;
}