import { examRepository } from '../../repositories/examRepository';
import { Exam } from '../../models/Exam';
import { generateId } from '../utils';

export const examService = {
    async getExams(): Promise<Exam[]> {
        return examRepository.getAll();
    },

    async getExamById(id: string): Promise<Exam | undefined> {
        return examRepository.getById(id);
    },

    async createExam(data: Omit<Exam, 'id' | 'userId'>): Promise<Exam> {
        const newExam: Exam = {
            ...data,
            id: generateId(),
            userId: 'default_user',
        };
        await examRepository.save(newExam);
        return newExam;
    },

    async updateExam(id: string, data: Partial<Exam>): Promise<void> {
        const existing = await examRepository.getById(id);
        if (!existing) throw new Error('Exam not found');

        const updated = { ...existing, ...data };
        await examRepository.update(updated);
    },

    async deleteExam(id: string): Promise<void> {
        await examRepository.remove(id);
    }
};
