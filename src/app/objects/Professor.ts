export interface Professor {
    id?: number;
    fio: string;
    phone?: string;
    user?: { id: number; username: string; email: string; role: string };
}