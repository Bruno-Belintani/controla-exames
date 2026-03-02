import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { medicationService } from '../core/services/medicationService';
import { InputField } from '../components/InputField';
import { DocumentPickerField } from '../components/DocumentPickerField';
import { PrimaryButton } from '../components/PrimaryButton';
import { validateRequired } from '../core/utils';

export const MedicationFormScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const id = route.params?.id;

    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [period, setPeriod] = useState('');
    const [schedule, setSchedule] = useState('');
    const [frequency, setFrequency] = useState('');
    const [stock, setStock] = useState('');
    const [observation, setObservation] = useState('');
    const [documentUri, setDocumentUri] = useState('');
    const [documentName, setDocumentName] = useState('');
    const [status, setStatus] = useState<'ativo' | 'inativo'>('ativo');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            loadMedication();
        }
    }, [id]);

    const loadMedication = async () => {
        const med = await medicationService.getMedicationById(id);
        if (med) {
            setName(med.nome);
            setDosage(med.dosagem);
            setPeriod(med.periodo || '');
            setSchedule(med.horarios);
            setFrequency(med.frequencia);
            setStock(med.estoque || '');
            setObservation(med.observacao || '');
            setDocumentUri(med.documentoUri || '');
            setDocumentName(med.documentoNome || '');
            setStatus(med.status);
        }
    };

    const handleSave = async () => {
        if (!validateRequired(name) || !validateRequired(dosage) || !validateRequired(schedule) || !validateRequired(frequency)) {
            Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await medicationService.updateMedication(id, {
                    nome: name,
                    dosagem: dosage,
                    periodo: period,
                    horarios: schedule,
                    frequencia: frequency,
                    estoque: stock,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            } else {
                await medicationService.createMedication({
                    nome: name,
                    dosagem: dosage,
                    periodo: period,
                    horarios: schedule,
                    frequencia: frequency,
                    estoque: stock,
                    observacao: observation,
                    documentoUri: documentUri,
                    documentoNome: documentName,
                    status,
                });
            }
            navigation.navigate('Resumo');
        } catch (error) {
            Alert.alert('Erro', 'Ocorreu um erro ao salvar o remédio.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        Alert.alert('Atenção', 'Deseja realmente excluir este remédio?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    setLoading(true);
                    await medicationService.deleteMedication(id);
                    setLoading(false);
                    navigation.goBack();
                }
            }
        ]);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <InputField
                label="Nome do Remédio *"
                value={name}
                onChangeText={setName}
                placeholder="Ex: Losartana"
            />
            <InputField
                label="Dosagem *"
                value={dosage}
                onChangeText={setDosage}
                placeholder="Ex: 50mg"
            />
            <InputField
                label="Período"
                value={period}
                onChangeText={setPeriod}
                placeholder="Ex: Manhã, Tarde, Contínuo"
            />
            <InputField
                label="Horários *"
                value={schedule}
                onChangeText={setSchedule}
                placeholder="Ex: 08:00, 20:00"
            />
            <InputField
                label="Frequência *"
                value={frequency}
                onChangeText={setFrequency}
                placeholder="Ex: 12 em 12 horas"
            />
            <InputField
                label="Estoque (Opcional)"
                value={stock}
                onChangeText={setStock}
                placeholder="Ex: 30"
                keyboardType="numeric"
            />
            <InputField
                label="Observação"
                value={observation}
                onChangeText={setObservation}
                placeholder="Ex: Tomar após as refeições"
            />

            <DocumentPickerField
                label="Receita ou Bula"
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
                    placeholder="ativo ou inativo"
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
