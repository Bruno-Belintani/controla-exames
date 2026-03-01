import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { AppointmentListScreen } from '../screens/AppointmentListScreen';
import { AppointmentFormScreen } from '../screens/AppointmentFormScreen';
import { ExamListScreen } from '../screens/ExamListScreen';
import { ExamFormScreen } from '../screens/ExamFormScreen';
import { COLORS } from '../core/constants';

const Tab = createBottomTabNavigator();
const AppointmentStack = createStackNavigator();
const ExamStack = createStackNavigator();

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

export const AppNavigator = () => {
    return (
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: COLORS.primary, headerShown: false }}>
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
        </Tab.Navigator>
    );
};
