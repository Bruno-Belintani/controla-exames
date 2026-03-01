import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { COLORS, SIZES } from '../core/constants';

type Variant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: Variant;
    loading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    title,
    variant = 'primary',
    loading = false,
    style,
    disabled,
    ...rest
}) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'secondary': return COLORS.secondary;
            case 'danger': return COLORS.danger;
            default: return COLORS.primary;
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: getBackgroundColor() },
                (disabled || loading) && styles.disabled,
                style
            ]}
            disabled={disabled || loading}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator color={COLORS.white} />
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 18,
        paddingHorizontal: SIZES.large,
        borderRadius: SIZES.large, // arredondado
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 56, // regra acessibilidade idoso
        flexDirection: 'row',
    },
    title: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: SIZES.small, // caso venha com icone
    },
    disabled: {
        opacity: 0.6,
    }
});
