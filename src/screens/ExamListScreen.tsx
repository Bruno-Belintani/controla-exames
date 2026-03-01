import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TextInput } from 'react-native';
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
        }
    }, [isFocused]);

    const filteredData = exams.filter(item =>
        item.tipo.toLowerCase().includes(search.toLowerCase()) ||
        item.laboratorio.toLowerCase().includes(search.toLowerCase())
    );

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
                        subtitle={`${formatDate(item.data)} - ${item.laboratorio}`}
                        statusText={item.status}
                        statusVariant={item.status === 'pendente' ? 'warning' : 'success'}
                        onPress={() => navigation.navigate('ExamForm', { id: item.id })}
                    />
                )}
                contentContainerStyle={styles.listContent}
            />

            <PrimaryButton
                title="Novo Exame"
                onPress={() => navigation.navigate('ExamForm')}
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
