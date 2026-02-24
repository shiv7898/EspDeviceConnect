import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { Colors } from '../theme/colors';

const Display = ({ value, mode, deviceType }) => {
    const { height: screenHeight } = useWindowDimensions();

    // deviceType: '0' (Analog), '1' (Digital)
    // mode: '0' (Read), '1' (Write)

    const isValueEmpty = value === "" || value === null;

    const getStatusText = () => {
        if (!deviceType) return "SELECT TYPE (1:A, 2:D)";
        let typeStr = deviceType === '0' ? "ANALOG" : "DIGITAL";
        if (mode === null) return `${typeStr} | SELECT MODE`;
        let modeStr = mode === '0' ? "READ" : "WRITE";
        return `${typeStr} | ${modeStr}`;
    };

    const displayValue = isValueEmpty ? "0" : value;

    return (
        <View style={styles.container}>
            <View style={[styles.screenContainer, { height: screenHeight * 0.15, minHeight: 100 }]}>
                <View style={styles.glowOverlay} />

                <View style={styles.headerRow}>
                    <Text style={styles.headerText}>{getStatusText()}</Text>
                </View>

                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={[
                        styles.displayText,
                        isValueEmpty && styles.placeholderText,
                        { fontSize: screenHeight < 700 ? 36 : 48 }
                    ]}
                >
                    {displayValue}
                </Text>

                {mode && (
                    <View style={styles.footerRow}>
                        <Text style={styles.modeIndicator}>READY TO SEND</Text>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: '5%',
        paddingVertical: '5%',
    },
    screenContainer: {
        backgroundColor: '#000',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: Colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 20,
    },
    glowOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 59, 59, 0.05)',
    },
    headerRow: {
        position: 'absolute',
        top: 8,
        left: 12,
        right: 12,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    headerText: {
        color: Colors.accent,
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
        opacity: 0.8,
    },
    displayText: {
        color: Colors.accent,
        fontWeight: 'bold',
        fontFamily: 'monospace',
        textShadowColor: Colors.accent,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
        paddingHorizontal: 10,
    },
    placeholderText: {
        opacity: 0.3,
    },
    footerRow: {
        position: 'absolute',
        bottom: 8,
        right: 12,
    },
    modeIndicator: {
        color: Colors.accent,
        fontSize: 10,
        fontWeight: 'bold',
        opacity: 0.6,
        letterSpacing: 1,
    },
});

export default Display;
