import { appointmentRepository } from '../../repositories/appointmentRepository';
import { Appointment } from '../../models/Appointment';
import { generateId } from '../utils';

export const appointmentService = {
    async getAppointments(): Promise<Appointment[]> {
        return appointmentRepository.getAll();
    },

    async getAppointmentById(id: string): Promise<Appointment | undefined> {
        return appointmentRepository.getById(id);
    },

    async createAppointment(data: Omit<Appointment, 'id' | 'userId'>): Promise<Appointment> {
        const newAppointment: Appointment = {
            ...data,
            id: generateId(),
            userId: 'default_user', // Mock user integration
        };
        await appointmentRepository.save(newAppointment);
        return newAppointment;
    },

    async updateAppointment(id: string, data: Partial<Appointment>): Promise<void> {
        const existing = await appointmentRepository.getById(id);
        if (!existing) throw new Error('Appointment not found');

        const updated = { ...existing, ...data };
        await appointmentRepository.update(updated);
    },

    async deleteAppointment(id: string): Promise<void> {
        await appointmentRepository.remove(id);
    }
};
