import mongoose, { Document, Schema } from "mongoose";

export interface IEmployerProfile extends Document {
    user: mongoose.Types.ObjectId,
    companyName: string,
    website?: string,
    industry: string,
    description: string,
    logoUrl?: string,
}

const EmployerProfileSchema: Schema = new Schema(
    {
        user: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        companyName: {
            type: String,
            required: true,
        },
        logoUrl: {
            type: String
        },
        website: {
            type: String
        },
        industry: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        }
    }, {
    timestamps: true
}
);

export default mongoose.model<IEmployerProfile>("EmployerProfile", EmployerProfileSchema);