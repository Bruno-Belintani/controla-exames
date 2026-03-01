import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PrimaryButton } from '../components/PrimaryButton';

export const HomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Controla Exames</Text>

            <PrimaryButton
                title="Minhas Consultas"
                style={styles.button}
                onPress={() => navigation.navigate('Consultas', { screen: 'AppointmentList' })}
            />
            <PrimaryButton
                title="Meus Exames"
                style={styles.button}
                onPress={() => navigation.navigate('Exames', { screen: 'ExamList' })}
            />
            <PrimaryButton
                title="Adicionar Consulta"
                style={styles.button}
                onPress={() => navigation.navigate('Consultas', { screen: 'AppointmentForm' })}
            />
            <PrimaryButton
                title="Adicionar Exame"
                style={styles.button}
                onPress={() => navigation.navigate('Exames', { screen: 'ExamForm' })}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
    button: {
        marginBottom: 10,
    }
});
