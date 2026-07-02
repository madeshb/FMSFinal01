// src/app/models/service-assignment.ts
export interface ServiceAssignment {
    assignmentId: string;
    serviceId: string;
    technicianId: string;
    regId: string;
    nameOfService: string;
    description: string;
    scheduleDate: Date;
    kilometer: number;
    status: string;
}