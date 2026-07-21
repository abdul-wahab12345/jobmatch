import mongoose, { Schema, Document } from "mongoose";

export interface ICandidateProfile extends Document {
    user: mongoose.Types.ObjectId,
    title: string,
    bio: string,
    skills: string[],
    experienceYears: number,
    resumeUrl?: string,
    imageUrl?: string,
    embedding?: number[]
}

const CandidateProfileSchema: Schema = new Schema(

    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        title: {
            type: String,
            required: true
        },
        imageUrl: {
            type: String
        },
        bio: {
            type: String,
            required: true
        },
        skills: {
            type: [String],
            required: true
        },
        experienceYears: {
            type: Number,
            required: true
        },
        resumeUrl: {
            type: String
        },
        embedding: {
            type: [Number]
        }
    }, {
    timestamps: true
}

);

export default mongoose.model<ICandidateProfile>("CandiDateProfile", CandidateProfileSchema);