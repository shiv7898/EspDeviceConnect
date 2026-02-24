import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    StatusBar,
    StyleSheet,
    View,
    Alert,
    useWindowDimensions
} from 'react-native';
import { Colors } from './src/theme/colors';
import Header from './src/components/Header';
import Display from './src/components/Display';
import ModeButtons from './src/components/ModeButtons';
import Keypad from './src/components/Keypad';
import SocketManager from './src/services/SocketManager';

const App = () => {
    // Selection state flow
    const [step, setStep] = useState(0); // 0: Selecting Type, 1: Ready for Mode/Number
    const [deviceType, setDeviceType] = useState(null); // '0' for Analog, '1' for Digital
    const [mode, setMode] = useState(null); // '0' for Read, '1' for Write
    const [value, setValue] = useState(""); // The device number

    const [connectionStatus, setConnectionStatus] = useState('OFFLINE');
    const { height: screenHeight } = useWindowDimensions();

    useEffect(() => {
        // Initialize Socket Connection
        SocketManager.setCallbacks(
            (data) => handleSocketMessage(data),
            (status) => setConnectionStatus(status)
        );

        SocketManager.connect('192.168.4.1', 8080); // Default ESP IP

        return () => {
            SocketManager.disconnect();
        };
    }, []);

    const resetSelection = () => {
        setStep(0);
        setDeviceType(null);
        setMode(null);
        setValue("");
    };

    const handleSocketMessage = (data) => {
        switch (data.type) {
            case 'ACK_SUCCESS':
                Alert.alert('Success', `Task Complete: [${data.packet}] successfully processed (ACK: Y)`);
                resetSelection();
                break;
            case 'ACK_FAILED':
                Alert.alert('Operation Failed', `The command [${data.packet}] was rejected by the server (ACK: N).`);
                break;
            case 'READ_DATA':
                setValue(data.value);
                setStep(1); // Ensure we are in entry step
                break;
            default:
                break;
        }
    };

    const handleKeyPress = (num) => {
        if (step === 0) {
            // Choice 1: Analog(0), Choice 2: Digital(1)
            if (num === 1) {
                setDeviceType('0');
                setStep(1);
            } else if (num === 2) {
                setDeviceType('1');
                setStep(1);
            }
        } else {
            // Standard numeric entry for device number
            if (value.length >= 6) return;
            setValue(prev => num.toString() + prev); // Prepend logic
        }
    };

    const handleClear = () => {
        if (value !== "") {
            setValue("");
        } else {
            resetSelection();
        }
    };

    const handleEnter = () => {
        if (deviceType === null) {
            Alert.alert('Input Required', 'Please select TYPE first (1: Analog, 2: Digital).');
            return;
        }

        if (mode === null) {
            Alert.alert('Input Required', 'Please select a Mode (READ or WRITE).');
            return;
        }

        if (value === "" && mode === '1') {
            Alert.alert('Empty Value', 'Please enter a device number for WRITE mode.');
            return;
        }

        const numericValue = parseInt(value || "0", 10);

        if (mode === '1' && numericValue > 250) {
            Alert.alert(
                'Safety Limit',
                'Maximum allowed device number is 250. Please correct and retry.',
                [{ text: 'OK', onPress: () => setValue("") }]
            );
            return;
        }

        // Final Packet Construction: Type bit + Mode bit + Value digits
        const packet = `${deviceType}${mode}${value}`;
        SocketManager.sendPacket(packet);

        // Note: We don't clear the value immediately; we wait for the ACK/Success message.
    };

    const handleModeChange = (newMode) => {
        setMode(newMode);
        // Do not clear value, as user might have typed it already
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

            <Header connectionStatus={connectionStatus} ipAddress="192.168.4.1" />

            <View style={[styles.mainContent, { paddingBottom: screenHeight < 700 ? 5 : 20 }]}>
                <View style={styles.topSection}>
                    <Display
                        value={value}
                        mode={mode}
                        deviceType={deviceType}
                    />
                    <ModeButtons
                        currentMode={mode}
                        onModeChange={handleModeChange}
                        disabled={deviceType === null}
                    />
                </View>

                <View style={styles.bottomSection}>
                    <Keypad
                        onKeyPress={handleKeyPress}
                        onClear={handleClear}
                        onEnter={handleEnter}
                        activeKeys={step === 0 ? [1, 2] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}
                    />
                </View>
            </View>

            <View style={styles.footerLine} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    mainContent: {
        flex: 1,
        gap: 15,
    },
    topSection: {
        width: '100%',
    },
    bottomSection: {
        width: '100%',
        justifyContent: 'flex-end',
    },
    footerLine: {
        height: 4,
        width: '100%',
        backgroundColor: Colors.accent,
        opacity: 0.2,
    }
});

export default App;
