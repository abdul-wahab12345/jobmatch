export interface ICandidateProfile {
    userId: string;
    userRef: string;
    title: string,
    bio: string;
    skills: string[];
    experienceYears: number;
    resumeUrl?: string;
    imageUrl?: string;
}

export interface IEmployerProfile {
    userId: string;
    userRef: string;
    companyName: string;
    website?: string;
    industry: string;
    description: string;
    logoUrl?: string;
}