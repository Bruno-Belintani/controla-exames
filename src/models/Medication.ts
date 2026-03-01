export interface Medication {
    id: string;
    userId: string;
    nome: string;
    dosagem: string;
    horarios: string; // Ex: "08:00, 20:00"
    frequencia: string; // Ex: "12 em 12 horas"
    estoque: string; // Ex: "10"
    status: 'ativo' | 'inativo';
}
