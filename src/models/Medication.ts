export interface Medication {
    id: string;
    userId: string;
    nome: string;
    dosagem: string;
    periodo?: string; // Manhã, Tarde, Noite, etc.
    horarios: string; // Ex: "08:00, 20:00"
    frequencia: string; // Ex: "12 em 12 horas"
    estoque: string; // Ex: "10"
    observacao?: string;
    documentoUri?: string;
    documentoNome?: string;
    status: 'ativo' | 'inativo';
}
