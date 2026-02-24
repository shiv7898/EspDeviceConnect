import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Colors } from '../theme/colors';

const Keypad = ({ onKeyPress, onClear, onEnter, activeKeys = null }) => {
    const { height: screenHeight, width: screenWidth } = useWindowDimensions();

    // Grid layout: 1-9, C, 0, ENTER
    const keys = [
        { label: '1', value: 1, type: 'num' },
        { label: '2', value: 2, type: 'num' },
        { label: '3', value: 3, type: 'num' },
        { label: '4', value: 4, type: 'num' },
        { label: '5', value: 5, type: 'num' },
        { label: '6', value: 6, type: 'num' },
        { label: '7', value: 7, type: 'num' },
        { label: '8', value: 8, type: 'num' },
        { label: '9', value: 9, type: 'num' },
        { label: 'C', value: 'C', type: 'clear' },
        { label: '0', value: 0, type: 'num' },
        { label: 'ENTER', value: 'ENTER', type: 'enter' }
    ];

    const isSmallScreen = screenHeight < 700;
    const keyWidth = (screenWidth * 0.9 - 30) / 3;
    const keyHeight = isSmallScreen ? 50 : 65;

    const handlePress = (key) => {
        if (key.type === 'num') {
            if (activeKeys && !activeKeys.includes(key.value)) return;
            onKeyPress(key.value);
        } else if (key.type === 'clear') {
            onClear();
        } else if (key.type === 'enter') {
            onEnter();
        }
    };

    const isButtonDisabled = (key) => {
        if (key.type === 'num' && activeKeys && !activeKeys.includes(key.value)) {
            return true;
        }
        return false;
    };

    return (
        <View style={styles.container}>
            <View style={styles.grid}>
                {keys.map((key, index) => {
                    const disabled = isButtonDisabled(key);
                    return (
                        <TouchableOpacity
                            key={index}
                            activeOpacity={disabled ? 1 : 0.6}
                            style={[
                                styles.key,
                                { width: keyWidth, height: keyHeight },
                                key.type === 'enter' && styles.enterKey,
                                key.type === 'clear' && styles.clearKey,
                                disabled && styles.disabledKey
                            ]}
                            onPress={() => handlePress(key)}
                            disabled={disabled}
                        >
                            <Text style={[
                                styles.keyText,
                                { fontSize: isSmallScreen ? (key.type === 'enter' ? 14 : 22) : (key.type === 'enter' ? 18 : 28) },
                                key.type === 'enter' && styles.enterText,
                                disabled && styles.disabledText
                            ]}>
                                {key.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: '5%',
        marginBottom: 5,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
    },
    key: {
        backgroundColor: Colors.buttonGrey,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#444',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
    },
    disabledKey: {
        backgroundColor: '#151515',
        borderColor: '#222',
        elevation: 0,
        shadowOpacity: 0,
    },
    clearKey: {
        backgroundColor: Colors.buttonGrey,
    },
    enterKey: {
        backgroundColor: Colors.accent,
        borderColor: Colors.accent,
    },
    keyText: {
        color: Colors.text,
        fontWeight: 'bold',
    },
    disabledText: {
        color: '#333',
    },
    enterText: {
        color: '#000',
    }
});

export default Keypad;
