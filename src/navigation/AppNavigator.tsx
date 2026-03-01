import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { AppointmentListScreen } from '../screens/AppointmentListScreen';
import { AppointmentFormScreen } from '../screens/AppointmentFormScreen';
import { ExamListScreen } from '../screens/ExamListScreen';
import { ExamFormScreen } from '../screens/ExamFormScreen';
import { MedicationListScreen } from '../screens/MedicationListScreen';
import { MedicationFormScreen } from '../screens/MedicationFormScreen';
import { COLORS } from '../core/constants';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();
const AppointmentStack = createStackNavigator();
const ExamStack = createStackNavigator();
const MedicationStack = createStackNavigator();

const AppointmentNavigator = () => (
    <AppointmentStack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.white }}>
        <AppointmentStack.Screen name="AppointmentList" component={AppointmentListScreen} options={{ title: 'Consultas' }} />
        <AppointmentStack.Screen name="AppointmentForm" component={AppointmentFormScreen} options={{ title: 'Formulário de Consulta' }} />
    </AppointmentStack.Navigator>
);

const ExamNavigator = () => (
    <ExamStack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.white }}>
        <ExamStack.Screen name="ExamList" component={ExamListScreen} options={{ title: 'Exames' }} />
        <ExamStack.Screen name="ExamForm" component={ExamFormScreen} options={{ title: 'Formulário de Exame' }} />
    </ExamStack.Navigator>
);

const MedicationNavigator = () => (
    <MedicationStack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.white }}>
        <MedicationStack.Screen name="MedicationList" component={MedicationListScreen} options={{ title: 'Remédios' }} />
        <MedicationStack.Screen name="MedicationForm" component={MedicationFormScreen} options={{ title: 'Formulário de Remédio' }} />
    </MedicationStack.Navigator>
);

export const AppNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: COLORS.primary,
                headerShown: false,
                tabBarIcon: ({ color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

                    if (route.name === 'Home') {
                        iconName = 'home-outline';
                    } else if (route.name === 'Consultas') {
                        iconName = 'calendar-outline';
                    } else if (route.name === 'Exames') {
                        iconName = 'document-text-outline';
                    } else if (route.name === 'Remédios') {
                        iconName = 'medical-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    title: 'Resumo',
                    headerShown: true,
                    headerStyle: { backgroundColor: COLORS.primary },
                    headerTintColor: COLORS.white
                }}
            />
            <Tab.Screen name="Consultas" component={AppointmentNavigator} />
            <Tab.Screen name="Exames" component={ExamNavigator} />
            <Tab.Screen name="Remédios" component={MedicationNavigator} />
        </Tab.Navigator>
    );
};
