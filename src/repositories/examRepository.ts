import AsyncStorage from '@react-native-async-storage/async-storage';
import { Exam } from '../../models/Exam';
import { STORAGE_KEYS } from '../core/constants';

export const examRepository = {
    async getAll(): Promise<Exam[]> {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEYS.EXAMS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting exams:', error);
            throw error;
        }
    },

    async getById(id: string): Promise<Exam | undefined> {
        try {
            const all = await this.getAll();
            return all.find(item => item.id === id);
        } catch (error) {
            console.error('Error getting exam by id:', error);
            throw error;
        }
    },

    async save(exam: Exam): Promise<void> {
        try {
            const all = await this.getAll();
            all.push(exam);
            await AsyncStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(all));
        } catch (error) {
            console.error('Error saving exam:', error);
            throw error;
        }
    },

    async update(exam: Exam): Promise<void> {
        try {
            const all = await this.getAll();
            const index = all.findIndex(item => item.id === exam.id);
            if (index !== -1) {
                all[index] = exam;
                await AsyncStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(all));
            }
        } catch (error) {
            console.error('Error updating exam:', error);
            throw error;
        }
    },

    async remove(id: string): Promise<void> {
        try {
            let all = await this.getAll();
            all = all.filter(item => item.id !== id);
            await AsyncStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(all));
        } catch (error) {
            console.error('Error removing exam:', error);
            throw error;
        }
    }
};
