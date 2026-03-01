import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TextInput, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { appointmentService } from '../core/services/appointmentService';
import { Appointment } from '../models/Appointment';
import { InfoCard } from '../components/InfoCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { formatDate } from '../core/utils';

export const AppointmentListScreen: React.FC = () => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [search, setSearch] = useState('');
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const navigation = useNavigation<any>();
    const isFocused = useIsFocused();

    const loadData = async () => {
        try {
            const data = await appointmentService.getAppointments();
            setAppointments(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (isFocused) {
            loadData();
            setSelectedIds(new Set()); // Limpa seleções ao recarregar a tela
        }
    }, [isFocused]);

    const filteredData = appointments.filter(item =>
        item.especialidade.toLowerCase().includes(search.toLowerCase()) ||
        item.medico.toLowerCase().includes(search.toLowerCase())
    );

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handleDeleteSelected = () => {
        Alert.alert('Excluir Selecionados', `Deseja excluir ${selectedIds.size} consulta(s)?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    for (const id of selectedIds) {
                        await appointmentService.deleteAppointment(id);
                    }
                    setSelectedIds(new Set());
                    loadData();
                }
            }
        ]);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="Buscar por médico ou especialidade"
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={filteredData}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <InfoCard
                        title={item.especialidade}
                        subtitle={`${formatDate(item.data)} às ${item.hora}${item.endereco ? ` - Local: ${item.endereco}` : ''} - Dr. ${item.medico}`}
                        statusText={item.status}
                        statusVariant={item.status === 'agendado' ? 'warning' : 'success'}
                        onPress={() => navigation.navigate('AppointmentForm', { id: item.id })}
                        selectable={true}
                        selected={selectedIds.has(item.id)}
                        onSelect={() => toggleSelection(item.id)}
                    />
                )}
                contentContainerStyle={styles.listContent}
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
                    title="Nova Consulta"
                    onPress={() => navigation.navigate('AppointmentForm')}
                    style={styles.fab}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    searchInput: {
        margin: SIZES.medium,
        padding: SIZES.medium,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.small,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    listContent: {
        paddingHorizontal: SIZES.medium,
        paddingBottom: 100,
    },
    fab: {
        position: 'absolute',
        bottom: SIZES.large,
        left: SIZES.medium,
        right: SIZES.medium,
    }
});
