import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../core/constants';
import { Medication } from '../models/Medication';

export const medicationRepository = {
    async getMedications(): Promise<Medication[]> {
        const data = await AsyncStorage.getItem(STORAGE_KEYS.MEDICATIONS);
        return data ? JSON.parse(data) : [];
    },

    async saveMedications(medications: Medication[]): Promise<void> {
        await AsyncStorage.setItem(STORAGE_KEYS.MEDICATIONS, JSON.stringify(medications));
    }
};
