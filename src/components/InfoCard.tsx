import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../core/constants';

interface InfoCardProps {
    title: string;
    subtitle: string;
    statusText?: string;
    statusVariant?: 'success' | 'warning' | 'danger' | 'default';
    onPress?: () => void;
}

export const InfoCard: React.FC<InfoCardProps> = ({
    title,
    subtitle,
    statusText,
    statusVariant = 'default',
    onPress
}) => {

    const getStatusColor = () => {
        switch (statusVariant) {
            case 'success': return COLORS.success;
            case 'warning': return COLORS.warning;
            case 'danger': return COLORS.danger;
            default: return COLORS.secondary;
        }
    };

    const CardContent = (
        <>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
            </View>
            {statusText && (
                <View style={[styles.badge, { backgroundColor: getStatusColor() }]}>
                    <Text style={styles.badgeText}>{statusText}</Text>
                </View>
            )}
        </>
    );

    if (onPress) {
        return (
            <TouchableOpacity style={styles.container} onPress={onPress}>
                {CardContent}
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>
            {CardContent}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: SIZES.medium,
        borderRadius: SIZES.small,
        marginBottom: SIZES.medium,
        borderWidth: 1,
        borderColor: COLORS.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    content: {
        flex: 1,
        marginRight: SIZES.medium,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.lightText,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '600',
    }
});
