export interface Exam {
    id: string;
    userId: string;
    tipo: string;
    data: string; // ISO string formated YYYY-MM-DD
    horarioChegada?: string; // HH:mm
    laboratorio: string;
    endereco?: string;
    resultado: string; // Link, file location or text
    status: 'pendente' | 'pronto';
}
