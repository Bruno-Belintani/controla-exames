import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TextInput } from 'react-native';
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
        }
    }, [isFocused]);

    const filteredData = appointments.filter(item =>
        item.especialidade.toLowerCase().includes(search.toLowerCase()) ||
        item.medico.toLowerCase().includes(search.toLowerCase())
    );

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
                        subtitle={`${formatDate(item.data)} às ${item.hora} - Dr. ${item.medico}`}
                        statusText={item.status}
                        statusVariant={item.status === 'agendado' ? 'warning' : 'success'}
                        onPress={() => navigation.navigate('AppointmentForm', { id: item.id })}
                    />
                )}
                contentContainerStyle={styles.listContent}
            />

            <PrimaryButton
                title="Nova Consulta"
                onPress={() => navigation.navigate('AppointmentForm')}
                style={styles.fab}
            />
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
