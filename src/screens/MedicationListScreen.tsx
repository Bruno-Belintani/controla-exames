import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, Text, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { Medication } from '../models/Medication';
import { medicationService } from '../core/services/medicationService';
import { InfoCard } from '../components/InfoCard';
import { PrimaryButton } from '../components/PrimaryButton';

export const MedicationListScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [medications, setMedications] = useState<Medication[]>([]);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    useFocusEffect(
        useCallback(() => {
            loadMedications();
            setSelectedIds(new Set());
        }, [])
    );

    const loadMedications = async () => {
        const meds = await medicationService.getMedications('default_user');
        setMedications(meds);
    };

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handleDeleteSelected = () => {
        Alert.alert('Excluir Selecionados', `Deseja excluir ${selectedIds.size} remédio(s)?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    for (const id of selectedIds) {
                        await medicationService.deleteMedication(id);
                    }
                    setSelectedIds(new Set());
                    loadMedications();
                }
            }
        ]);
    };

    const renderItem = ({ item }: { item: Medication }) => (
        <InfoCard
            type="pill"
            title={item.nome}
            subtitle={`${item.dosagem} - ${item.frequencia} (${item.horarios})${item.periodo ? ` - ${item.periodo}` : ''}`}
            onPress={() => navigation.navigate('MedicationForm', { id: item.id })}
            selectable={true}
            selected={selectedIds.has(item.id)}
            onSelect={() => toggleSelection(item.id)}
        />
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={medications}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listArea}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Nenhum remédio cadastrado.</Text>
                }
            />

            {selectedIds.size > 0 ? (
                <PrimaryButton
                    title={`Excluir Selecionados (${selectedIds.size})`}
                    variant="danger"
                    onPress={handleDeleteSelected}
                    style={styles.fab}
                />
            ) : (
                <PrimaryButton
                    title="Novo Remédio"
                    onPress={() => navigation.navigate('MedicationForm')}
                    style={styles.fab}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.appBackground,
    },
    listArea: {
        padding: SIZES.large,
        paddingBottom: 100, // Espaço para não esconder itens atrás do FAB
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: COLORS.lightText,
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        bottom: SIZES.large,
        left: SIZES.medium,
        right: SIZES.medium,
    }
});
