export interface Exam {
    id: string;
    userId: string;
    tipo: string;
    data: string; // ISO string formated YYYY-MM-DD
    hora?: string; // Horário marcado do exame HH:MM
    horarioChegada?: string; // HH:mm
    laboratorio: string;
    endereco?: string;
    resultado: string; // Link, file location or text
    observacao?: string;
    documentoUri?: string;
    documentoNome?: string;
    status: 'pendente' | 'pronto';
}
