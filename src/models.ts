interface Workshop {
    id: number;
    title: string;
    date: string;
    duration: string;
    mode: string;
    fee: number;
}

type RegistrationStatus =
    | "pending"
    | "confirmed"
    | "cancelled";

interface Registration {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    workshopId: number;
    experienceLevel: string;
    status: RegistrationStatus;
}