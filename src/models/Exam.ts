export interface Exam {
    id: string;
    userId: string;
    tipo: string;
    data: string; // ISO string formated YYYY-MM-DD
    laboratorio: string;
    resultado: string; // Link, file location or text
    status: 'pendente' | 'pronto';
}
