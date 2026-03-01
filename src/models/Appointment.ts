export interface Appointment {
    id: string;
    userId: string;
    data: string; // ISO string formated YYYY-MM-DD
    hora: string; // HH:mm
    medico: string;
    especialidade: string;
    status: 'agendado' | 'realizado' | 'cancelado';
}
