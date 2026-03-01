import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../core/constants';

interface InfoCardProps {
    title: string;
    subtitle: string;
    statusText?: string;
    statusVariant?: 'success' | 'warning' | 'danger' | 'default';
    type?: 'consult' | 'exam' | 'pill'; // Usado para definir a cor lateral
    onPress?: () => void;
    onComplete?: () => void;
    selectable?: boolean;
    selected?: boolean;
    onSelect?: () => void;
}

export const InfoCard: React.FC<InfoCardProps> = ({
    title,
    subtitle,
    statusText,
    statusVariant = 'default',
    type = 'consult',
    onPress,
    onComplete,
    selectable = false,
    selected = false,
    onSelect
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

    const renderCheckbox = () => {
        if (!selectable) return null;
        return (
            <TouchableOpacity onPress={onSelect} style={styles.checkboxContainer} activeOpacity={0.6}>
                <Ionicons
                    name={selected ? "checkbox" : "square-outline"}
                    size={28}
                    color={selected ? COLORS.primary : COLORS.lightText}
                />
            </TouchableOpacity>
        );
    };

    if (onPress) {
        return (
            <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
                <View style={styles.contentWrapper}>
                    {renderCheckbox()}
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

                    {onComplete && (
                        <TouchableOpacity
                            style={styles.completeAction}
                            onPress={(e) => {
                                // e.stopPropagation() não é tão nativo no RN Touchable,
                                // pra evitar disparo do pai (onPress), vamos apenas 
                                // focar no elemento clicado ou separar os touchables
                                onComplete();
                            }}
                            activeOpacity={0.6}
                        >
                            <Ionicons name="checkmark-circle" size={36} color={COLORS.success} />
                        </TouchableOpacity>
                    )}
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.contentWrapper}>
                {renderCheckbox()}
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

                {onComplete && (
                    <TouchableOpacity
                        style={styles.completeAction}
                        onPress={onComplete}
                        activeOpacity={0.6}
                    >
                        <Ionicons name="checkmark-circle" size={36} color={COLORS.success} />
                    </TouchableOpacity>
                )}
            </View>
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
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    completeAction: {
        marginLeft: SIZES.small,
        marginRight: SIZES.medium,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    checkboxContainer: {
        paddingHorizontal: SIZES.small,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
