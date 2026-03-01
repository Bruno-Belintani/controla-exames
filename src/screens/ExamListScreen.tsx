import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TextInput, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { examService } from '../core/services/examService';
import { Exam } from '../models/Exam';
import { InfoCard } from '../components/InfoCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { formatDate } from '../core/utils';

export const ExamListScreen: React.FC = () => {
    const [exams, setExams] = useState<Exam[]>([]);
    const [search, setSearch] = useState('');
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const navigation = useNavigation<any>();
    const isFocused = useIsFocused();

    const loadData = async () => {
        try {
            const data = await examService.getExams();
            setExams(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (isFocused) {
            loadData();
            setSelectedIds(new Set());
        }
    }, [isFocused]);

    const filteredData = exams.filter(item =>
        item.tipo.toLowerCase().includes(search.toLowerCase()) ||
        item.laboratorio.toLowerCase().includes(search.toLowerCase())
    );

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handleDeleteSelected = () => {
        Alert.alert('Excluir Selecionados', `Deseja excluir ${selectedIds.size} exame(s)?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir',
                style: 'destructive',
                onPress: async () => {
                    for (const id of selectedIds) {
                        await examService.deleteExam(id);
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
                placeholder="Buscar por tipo ou laboratório"
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={filteredData}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <InfoCard
                        title={item.tipo}
                        subtitle={`${formatDate(item.data)}${item.hora ? ` às ${item.hora}` : ''} - ${item.laboratorio}`}
                        statusText={item.status}
                        statusVariant={item.status === 'pendente' ? 'warning' : 'success'}
                        onPress={() => navigation.navigate('ExamForm', { id: item.id })}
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
                    title="Novo Exame"
                    onPress={() => navigation.navigate('ExamForm')}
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
