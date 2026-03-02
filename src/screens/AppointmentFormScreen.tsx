import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { appointmentService } from '../core/services/appointmentService';
import { InputField } from '../components/InputField';
import { DocumentPickerField } from '../components/DocumentPickerField';
import { PrimaryButton } from '../components/PrimaryButton';
import { validateRequired } from '../core/utils';

export const AppointmentFormScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const id = route.params?.id;

    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [doctor, setDoctor] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [address, setAddress] = useState('');
    const [arrivalTime, setArrivalTime] = useState('');
    const [observation, setObservation] = useState('');
    const [documentUri, setDocumentUri] = useState('');
    const [documentName, setDocumentName] = useState('');
    const [status, setStatus] = useState<'agendado' | 'realizado' | 'cancelado'>('agendado');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            loadAppointment();
        }
    }, [id]);

    const loadAppointment = async () => {
        const apt = await appointmentService.getAppointmentById(id);
        if (apt) {
            setDate(apt.data);
            setTime(apt.hora);
            setDoctor(apt.medico);
            setSpecialty(apt.especialidade);
            setAddress(apt.endereco || '');
            setArrivalTime(apt.horarioChegada || '');
            setObservation(apt.observacao || '');
            setDocumentUri(apt.documentoUri || '');
            setDocumentName(apt.documentoNome || '');
            setStatus(apt.status);
        }
    };

    const handleSave = async () => {
        if (!validateRequired(date) || !validateRequired(time) || !validateRequired(doctor) || !validateRequired(specialty)) {
            Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await appointmentService.updateAppointment(id, {
                    data: date,
                    hora: time,
                    horarioChegada: arrivalTime,
                    medico: doctor,
                    especialidade: specialty,
                    endereco: address,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            } else {
                await appointmentService.createAppointment({
                    data: date,
                    hora: time,
                    horarioChegada: arrivalTime,
                    medico: doctor,
                    especialidade: specialty,
                    endereco: address,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Erro', 'Ocorreu um erro ao salvar a consulta.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        Alert.alert('Atenção', 'Deseja realmente excluir esta consulta?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    setLoading(true);
                    await appointmentService.deleteAppointment(id);
                    setLoading(false);
                    navigation.goBack();
                }
            }
        ]);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <InputField
                label="Especialidade *"
                value={specialty}
                onChangeText={setSpecialty}
                placeholder="Cardiologia"
            />
            <InputField
                label="Médico *"
                value={doctor}
                onChangeText={setDoctor}
                placeholder="Nome do médico"
            />
            <InputField
                label="Data (YYYY-MM-DD) *"
                value={date}
                onChangeText={setDate}
                placeholder="2025-01-30"
            />
            <InputField
                label="Hora da Consulta (HH:MM) *"
                value={time}
                onChangeText={setTime}
                placeholder="14:30"
            />
            <InputField
                label="Horário Chegada (HH:MM)"
                value={arrivalTime}
                onChangeText={setArrivalTime}
                placeholder="14:00"
            />
            <InputField
                label="Endereço"
                value={address}
                onChangeText={setAddress}
                placeholder="Avenida Paulista, 1000..."
            />
            <InputField
                label="Observação"
                value={observation}
                onChangeText={setObservation}
                placeholder="Ex: Levar exames anteriores"
            />

            <DocumentPickerField
                label="Anexos"
                documentUri={documentUri}
                documentName={documentName}
                onDocumentSelected={(uri, name) => {
                    setDocumentUri(uri);
                    setDocumentName(name);
                }}
                onDocumentRemoved={() => {
                    setDocumentUri('');
                    setDocumentName('');
                }}
            />

            {id && (
                <InputField
                    label="Status"
                    value={status}
                    onChangeText={(val) => setStatus(val as any)}
                    placeholder="agendado, realizado ou cancelado"
                />
            )}

            <PrimaryButton
                title="Salvar"
                onPress={handleSave}
                loading={loading}
                style={styles.button}
            />

            {id && (
                <PrimaryButton
                    title="Excluir"
                    variant="danger"
                    onPress={handleDelete}
                    loading={loading}
                    style={styles.button}
                />
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: SIZES.medium,
    },
    button: {
        marginTop: SIZES.medium,
    }
});
