import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appointment } from '../../models/Appointment';
import { STORAGE_KEYS } from '../core/constants';

export const appointmentRepository = {
    async getAll(): Promise<Appointment[]> {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting appointments:', error);
            throw error;
        }
    },

    async getById(id: string): Promise<Appointment | undefined> {
        try {
            const all = await this.getAll();
            return all.find(item => item.id === id);
        } catch (error) {
            console.error('Error getting appointment by id:', error);
            throw error;
        }
    },

    async save(appointment: Appointment): Promise<void> {
        try {
            const all = await this.getAll();
            all.push(appointment);
            await AsyncStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(all));
        } catch (error) {
            console.error('Error saving appointment:', error);
            throw error;
        }
    },

    async update(appointment: Appointment): Promise<void> {
        try {
            const all = await this.getAll();
            const index = all.findIndex(item => item.id === appointment.id);
            if (index !== -1) {
                all[index] = appointment;
                await AsyncStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(all));
            }
        } catch (error) {
            console.error('Error updating appointment:', error);
            throw error;
        }
    },

    async remove(id: string): Promise<void> {
        try {
            let all = await this.getAll();
            all = all.filter(item => item.id !== id);
            await AsyncStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(all));
        } catch (error) {
            console.error('Error removing appointment:', error);
            throw error;
        }
    }
};
