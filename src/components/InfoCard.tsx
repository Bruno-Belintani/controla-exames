import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../core/constants';

interface InfoCardProps {
    title: string;
    subtitle: string;
    statusText?: string;
    statusVariant?: 'success' | 'warning' | 'danger' | 'default';
    type?: 'consult' | 'exam' | 'pill'; // Usado para definir a cor lateral
    onPress?: () => void;
}

export const InfoCard: React.FC<InfoCardProps> = ({
    title,
    subtitle,
    statusText,
    statusVariant = 'default',
    type = 'consult',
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

    const getHighlightColor = () => {
        switch (type) {
            case 'exam': return COLORS.highlightExam;
            case 'pill': return COLORS.highlightPill;
            default: return COLORS.highlightConsult; // consult
        }
    }

    const CardContent = (
        <View style={styles.contentWrapper}>
            <View style={[styles.highlight, { backgroundColor: getHighlightColor() }]} />
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.subtitle} numberOfLines={2}>{subtitle}</Text>
            </View>
            {statusText && (
                <View style={[styles.badge, { backgroundColor: getStatusColor() }]}>
                    <Text style={styles.badgeText}>{statusText}</Text>
                </View>
            )}
        </View>
    );

    if (onPress) {
        return (
            <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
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
        backgroundColor: COLORS.white,
        borderRadius: SIZES.medium,
        marginBottom: SIZES.medium,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'hidden', // Importante para o left border não vazar o radius
    },
    contentWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: SIZES.medium,
        minHeight: 80, // Acessibilidade idosos: área de card grande
    },
    highlight: {
        width: 8,
        height: '100%',
        marginRight: SIZES.medium,
    },
    content: {
        flex: 1,
        paddingVertical: SIZES.medium,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.lightText,
        lineHeight: 22,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        marginLeft: SIZES.small,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '700',
    }
});
