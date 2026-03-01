import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { PrimaryButton } from '../components/PrimaryButton';
import { InfoCard } from '../components/InfoCard';

export const HomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [fabOpen, setFabOpen] = useState(false);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollArea}>

                {/* Cabeçalho Limpo */}
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>🏥</Text>
                    <Text style={styles.headerTitle}>Controla Exames</Text>
                </View>

                {/* Área de Cards (Mocks/Resumo) */}
                <InfoCard
                    type="consult"
                    title="Próxima Consulta"
                    subtitle="Cardiologista – 12/04 às 14h"
                    onPress={() => navigation.navigate('Consultas', { screen: 'AppointmentForm' })}
                />

                <InfoCard
                    type="exam"
                    title="Próximo Exame"
                    subtitle="Hemograma – 15/04"
                    onPress={() => navigation.navigate('Exames', { screen: 'ExamForm' })}
                />

                <InfoCard
                    type="pill"
                    title="Remédios de Hoje"
                    subtitle="💊 Losartana 50mg – 08h"
                />

                {/* Botões Principais de Navegação Inferior */}
                <View style={styles.actionsBox}>
                    <PrimaryButton
                        title="📅  Minhas Consultas"
                        style={styles.actionButton}
                        onPress={() => navigation.navigate('Consultas', { screen: 'AppointmentList' })}
                    />
                    <PrimaryButton
                        title="🧪  Meus Exames"
                        style={styles.actionButton}
                        onPress={() => navigation.navigate('Exames', { screen: 'ExamList' })}
                    />
                </View>

            </ScrollView>

            {/* Menu FAB customizado */}
            {fabOpen && (
                <View style={styles.fabMenuContainer}>
                    <TouchableOpacity
                        style={styles.fabMenuItem}
                        onPress={() => { setFabOpen(false); navigation.navigate('Consultas', { screen: 'AppointmentForm' }); }}
                    >
                        <Text style={styles.fabMenuText}>Adicionar Consulta</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.fabMenuItem}
                        onPress={() => { setFabOpen(false); navigation.navigate('Exames', { screen: 'ExamForm' }); }}
                    >
                        <Text style={styles.fabMenuText}>Adicionar Exame</Text>
                    </TouchableOpacity>
                </View>
            )}

            <TouchableOpacity
                style={[styles.fab, fabOpen && styles.fabOpen]}
                onPress={() => setFabOpen(!fabOpen)}
                activeOpacity={0.8}
            >
                <Text style={styles.fabIcon}>{fabOpen ? '✕' : '＋'}</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.appBackground,
    },
    scrollArea: {
        padding: SIZES.large,
        paddingBottom: 100, // espaço de respiro pro fab
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SIZES.large,
        marginBottom: SIZES.xlarge,
    },
    headerIcon: {
        fontSize: 32,
        marginRight: SIZES.small,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primaryDark,
    },
    actionsBox: {
        marginTop: SIZES.xlarge,
        borderTopWidth: 1,
        borderColor: COLORS.border,
        paddingTop: SIZES.large,
    },
    actionButton: {
        marginBottom: SIZES.medium,
    },

    // Floating Action Button
    fab: {
        position: 'absolute',
        bottom: SIZES.large,
        right: SIZES.large,
        backgroundColor: COLORS.primary,
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.primaryDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    fabOpen: {
        backgroundColor: COLORS.danger,
    },
    fabIcon: {
        fontSize: 32,
        color: COLORS.white,
        fontWeight: '300',
        lineHeight: 36,
    },
    fabMenuContainer: {
        position: 'absolute',
        bottom: 96,
        right: SIZES.large,
        alignItems: 'flex-end',
    },
    fabMenuItem: {
        backgroundColor: COLORS.white,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 24,
        marginBottom: SIZES.small,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    fabMenuText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.primary,
    }
});
