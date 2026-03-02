import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { COLORS, SIZES } from '../core/constants';

interface DocumentPickerFieldProps {
    label: string;
    documentUri?: string;
    documentName?: string;
    onDocumentSelected: (uri: string, name: string) => void;
    onDocumentRemoved: () => void;
}

export const DocumentPickerField: React.FC<DocumentPickerFieldProps> = ({
    label,
    documentUri,
    documentName,
    onDocumentSelected,
    onDocumentRemoved
}) => {

    const handlePickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: '*/*',
                copyToCacheDirectory: true,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const asset = result.assets[0];
                onDocumentSelected(asset.uri, asset.name);
            }
        } catch (error) {
            console.error('Error picking document', error);
        }
    };

    const handleOpenDocument = async () => {
        if (documentUri) {
            try {
                await Linking.openURL(documentUri);
            } catch (err) {
                Alert.alert('Erro', 'Não foi possível abrir o anexo.');
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            {documentUri ? (
                <View style={styles.documentCard}>
                    <TouchableOpacity style={styles.documentInfo} onPress={handleOpenDocument}>
                        <Ionicons name="document-text" size={24} color={COLORS.primary} />
                        <Text style={styles.documentName} numberOfLines={1}>
                            {documentName || 'Documento Anexado'}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onDocumentRemoved} style={styles.removeButton}>
                        <Ionicons name="close-circle" size={24} color={COLORS.danger} />
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={styles.uploadButton} onPress={handlePickDocument}>
                    <Ionicons name="cloud-upload-outline" size={24} color={COLORS.primary} />
                    <Text style={styles.uploadText}>Anexar Documento</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SIZES.medium,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: 8,
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderStyle: 'dashed',
        borderRadius: SIZES.small,
        padding: SIZES.medium,
    },
    uploadText: {
        marginLeft: SIZES.small,
        fontSize: 16,
        color: COLORS.primary,
        fontWeight: '600',
    },
    documentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderRadius: SIZES.small,
        padding: SIZES.small,
    },
    documentInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    documentName: {
        flex: 1,
        marginLeft: SIZES.small,
        fontSize: 14,
        color: COLORS.black,
    },
    removeButton: {
        marginLeft: SIZES.small,
        padding: 4,
    }
});
