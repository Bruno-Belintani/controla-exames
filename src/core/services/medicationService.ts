import { Medication } from '../../models/Medication';
import { medicationRepository } from '../../repositories/medicationRepository';
import { generateId } from '../utils';

export const medicationService = {
    async getMedications(userId: string): Promise<Medication[]> {
        const medications = await medicationRepository.getMedications();
        return medications.filter(m => m.userId === userId);
    },

    async getMedicationById(id: string): Promise<Medication | undefined> {
        const medications = await medicationRepository.getMedications();
        return medications.find(m => m.id === id);
    },

    async createMedication(medicationData: Omit<Medication, 'id' | 'userId'>): Promise<Medication> {
        const medications = await medicationRepository.getMedications();
        const newMedication: Medication = {
            ...medicationData,
            id: generateId(),
            userId: 'default_user', // mock
        };

        medications.push(newMedication);
        await medicationRepository.saveMedications(medications);
        return newMedication;
    },

    async updateMedication(id: string, updates: Partial<Omit<Medication, 'id' | 'userId'>>): Promise<Medication> {
        const medications = await medicationRepository.getMedications();
        const index = medications.findIndex(m => m.id === id);

        if (index === -1) throw new Error('Medication not found');

        const updatedMedication = { ...medications[index], ...updates };
        medications[index] = updatedMedication;

        await medicationRepository.saveMedications(medications);
        return updatedMedication;
    },

    async deleteMedication(id: string): Promise<void> {
        const medications = await medicationRepository.getMedications();
        const filtered = medications.filter(m => m.id !== id);
        await medicationRepository.saveMedications(filtered);
    }
};
