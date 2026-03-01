export interface Appointment {
    id: string;
    userId: string;
    data: string; // ISO string formated YYYY-MM-DD
    hora: string; // HH:mm
    horarioChegada?: string; // HH:mm
    medico: string;
    especialidade: string;
    endereco?: string;
    status: 'agendado' | 'realizado' | 'cancelado';
}
