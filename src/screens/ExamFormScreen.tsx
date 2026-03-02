import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { examService } from '../core/services/examService';
import { InputField } from '../components/InputField';
import { DocumentPickerField } from '../components/DocumentPickerField';
import { PrimaryButton } from '../components/PrimaryButton';
import { validateRequired } from '../core/utils';

export const ExamFormScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const id = route.params?.id;

    const [type, setType] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [laboratory, setLaboratory] = useState('');
    const [address, setAddress] = useState('');
    const [arrivalTime, setArrivalTime] = useState('');
    const [result, setResult] = useState('');
    const [observation, setObservation] = useState('');
    const [documentUri, setDocumentUri] = useState('');
    const [documentName, setDocumentName] = useState('');
    const [status, setStatus] = useState<'pendente' | 'pronto'>('pendente');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            loadExam();
        }
    }, [id]);

    const loadExam = async () => {
        const exam = await examService.getExamById(id);
        if (exam) {
            setType(exam.tipo);
            setDate(exam.data);
            setTime(exam.hora || '');
            setLaboratory(exam.laboratorio);
            setAddress(exam.endereco || '');
            setArrivalTime(exam.horarioChegada || '');
            setResult(exam.resultado);
            setObservation(exam.observacao || '');
            setDocumentUri(exam.documentoUri || '');
            setDocumentName(exam.documentoNome || '');
            setStatus(exam.status);
        }
    };

    const handleSave = async () => {
        if (!validateRequired(type) || !validateRequired(date) || !validateRequired(laboratory)) {
            Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await examService.updateExam(id, {
                    tipo: type,
                    data: date,
                    hora: time,
                    horarioChegada: arrivalTime,
                    laboratorio: laboratory,
                    endereco: address,
                    resultado: result,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            } else {
                await examService.createExam({
                    tipo: type,
                    data: date,
                    hora: time,
                    horarioChegada: arrivalTime,
                    laboratorio: laboratory,
                    endereco: address,
                    resultado: result,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            }
            navigation.navigate('Resumo');
        } catch (error) {
            Alert.alert('Erro', 'Ocorreu um erro ao salvar o exame.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        Alert.alert('Atenção', 'Deseja realmente excluir este exame?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    setLoading(true);
                    await examService.deleteExam(id);
                    setLoading(false);
                    navigation.goBack();
                }
            }
        ]);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <InputField
                label="Tipo de Exame *"
                value={type}
                onChangeText={setType}
                placeholder="Hemograma"
            />
            <InputField
                label="Data (YYYY-MM-DD) *"
                value={date}
                onChangeText={setDate}
                placeholder="2025-01-30"
            />
            <InputField
                label="Hora do Exame (Opcional)"
                value={time}
                onChangeText={setTime}
                placeholder="Ex: 10:00"
            />
            <InputField
                label="Laboratório *"
                value={laboratory}
                onChangeText={setLaboratory}
                placeholder="Nome do laboratório"
            />
            <InputField
                label="Horário Chegada (Opcional)"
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
                label="Resultado URL (Opcional)"
                value={result}
                onChangeText={setResult}
                placeholder="https://..."
            />
            <InputField
                label="Observação"
                value={observation}
                onChangeText={setObservation}
                placeholder="Ex: Jejum de 12 horas"
            />

            <DocumentPickerField
                label="Resultados e Anexos"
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
                    placeholder="pendente ou pronto"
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
