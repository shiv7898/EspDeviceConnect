import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Colors } from '../theme/colors';

const ModeButtons = ({ currentMode, onModeChange, disabled }) => {
    const { height: screenHeight } = useWindowDimensions();
    const isSmallScreen = screenHeight < 700;

    return (
        <View style={[styles.container, disabled && styles.disabledContainer]}>
            <TouchableOpacity
                activeOpacity={0.7}
                disabled={disabled}
                style={[
                    styles.button,
                    { height: isSmallScreen ? 45 : 55 },
                    currentMode === '0' && styles.activeButton,
                    disabled && styles.disabledButton
                ]}
                onPress={() => onModeChange('0')}
            >
                <Text style={[
                    styles.buttonText,
                    { fontSize: isSmallScreen ? 14 : 16 },
                    currentMode === '0' && styles.activeButtonText,
                    disabled && styles.disabledText
                ]}>READ</Text>
            </TouchableOpacity>

            <View style={{ width: 15 }} />

            <TouchableOpacity
                activeOpacity={0.7}
                disabled={disabled}
                style={[
                    styles.button,
                    { height: isSmallScreen ? 45 : 55 },
                    currentMode === '1' && styles.activeButton,
                    disabled && styles.disabledButton
                ]}
                onPress={() => onModeChange('1')}
            >
                <Text style={[
                    styles.buttonText,
                    { fontSize: isSmallScreen ? 14 : 16 },
                    currentMode === '1' && styles.activeButtonText,
                    disabled && styles.disabledText
                ]}>WRITE</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        width: '100%',
        paddingHorizontal: '5%',
        marginBottom: 5,
    },
    disabledContainer: {
        opacity: 0.4,
    },
    button: {
        flex: 1,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    activeButton: {
        backgroundColor: Colors.accent,
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 8,
    },
    disabledButton: {
        borderColor: '#333',
    },
    buttonText: {
        color: Colors.accent,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    activeButtonText: {
        color: '#000',
    },
    disabledText: {
        color: '#444',
    }
});

export default ModeButtons;
