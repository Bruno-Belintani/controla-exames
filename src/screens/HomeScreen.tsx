import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { COLORS, SIZES } from '../core/constants';
import { InfoCard } from '../components/InfoCard';
import { appointmentService } from '../core/services/appointmentService';
import { examService } from '../core/services/examService';
import { medicationService } from '../core/services/medicationService';
import { Appointment } from '../models/Appointment';
import { Exam } from '../models/Exam';
import { Medication } from '../models/Medication';
import { formatDate } from '../core/utils';

export const HomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [fabOpen, setFabOpen] = useState(false);

    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [exams, setExams] = useState<Exam[]>([]);
    const [medications, setMedications] = useState<Medication[]>([]);

    const loadData = async () => {
        try {
            const apts = await appointmentService.getAppointments();
            const exms = await examService.getExams();
            const meds = await medicationService.getMedications('default_user');

            // Filtra só os que não foram concluídos
            setAppointments(apts.filter(a => a.status !== 'realizado' && a.status !== 'cancelado'));
            setExams(exms.filter(e => e.status !== 'pronto'));
            setMedications(meds.filter(m => m.status !== 'inativo'));
        } catch (error) {
            console.error('Erro ao carregar os dados da Home: ', error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const completeAppointment = async (id: string) => {
        await appointmentService.updateAppointment(id, { status: 'realizado' });
        loadData();
    };

    const completeExam = async (id: string) => {
        await examService.updateExam(id, { status: 'pronto' });
        loadData();
    };

    const completeMedication = async (id: string) => {
        // Remédios geralmente são contínuos, mas se "Concluído" for mudar status pra inativo:
        await medicationService.updateMedication(id, { status: 'inativo' });
        loadData();
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollArea}>

                {/* Cabeçalho Limpo */}
                <View style={styles.header}>
                    <Image
                        source={require('../../assets/logo.png')}
                        style={styles.headerLogo}
                        resizeMode="contain"
                    />
                    <Text style={styles.headerTitle}>Controla Exames</Text>
                </View>

                {/* Área de Cards (Resumo Dinâmico) */}
                {appointments.length === 0 && exams.length === 0 && medications.length === 0 && (
                    <Text style={styles.emptyText}>Tudo em dia! Nenhuma pendência para hoje.</Text>
                )}

                {appointments.map(apt => (
                    <InfoCard
                        key={apt.id}
                        type="consult"
                        title={apt.especialidade}
                        subtitle={`${formatDate(apt.data)} às ${apt.hora}${apt.endereco ? ` - Local: ${apt.endereco}` : ''} - Dr. ${apt.medico}`}
                        statusText="Agendado"
                        statusVariant="warning"
                        onPress={() => navigation.navigate('Consultas', { screen: 'AppointmentForm', params: { id: apt.id } })}
                        onComplete={() => completeAppointment(apt.id)}
                    />
                ))}

                {exams.map(exam => (
                    <InfoCard
                        key={exam.id}
                        type="exam"
                        title={exam.tipo}
                        subtitle={`${formatDate(exam.data)}${exam.hora ? ` às ${exam.hora}` : ''} no ${exam.laboratorio}`}
                        statusText="Pendente"
                        statusVariant="warning"
                        onPress={() => navigation.navigate('Exames', { screen: 'ExamForm', params: { id: exam.id } })}
                        onComplete={() => completeExam(exam.id)}
                    />
                ))}

                {medications.map(med => (
                    <InfoCard
                        key={med.id}
                        type="pill"
                        title={med.nome}
                        subtitle={`💊 ${med.dosagem} – ${med.horarios}${med.periodo ? ` (${med.periodo})` : ''}`}
                        statusText="Pendente Hoje"
                        statusVariant="warning"
                        onPress={() => navigation.navigate('Remédios', { screen: 'MedicationForm', params: { id: med.id } })}
                        onComplete={() => completeMedication(med.id)}
                    />
                ))}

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
                    <TouchableOpacity
                        style={styles.fabMenuItem}
                        onPress={() => { setFabOpen(false); navigation.navigate('Remédios', { screen: 'MedicationForm' }); }}
                    >
                        <Text style={styles.fabMenuText}>Adicionar Remédio</Text>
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
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: SIZES.small,
        marginBottom: SIZES.large,
        height: 60, // Menor que o 100 anterior
    },
    headerLogo: {
        width: 40,
        height: 40,
        marginRight: SIZES.small,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.primary,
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
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: COLORS.lightText,
        fontSize: 16,
    }
});
