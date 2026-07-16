import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";
import { Role, ROLES } from "../../constants/roles.js"

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: Role;
    phone: string;
    matchScore?: number;
    comparePassword(enteredPassword: string): Promise<boolean>;

}

const UserSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            required: true,
            type: String
        },
        phone: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ROLES,
            default: Role.CANDIDATE
        }
    },
    {
        timestamps: true
    }
);

UserSchema.pre("save", async function (this: IUser) {
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function (enteredPassword: string): Promise<boolean> {
    return await bcrypt.compare(enteredPassword, this.password);
}

export default mongoose.model<IUser>('User', UserSchema);

