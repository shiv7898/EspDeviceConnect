import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';
import SocketManager from '../services/SocketManager';

const Header = ({ connectionStatus, ipAddress }) => {
    const { height: screenHeight } = useWindowDimensions();

    const getStatusColor = () => {
        switch (connectionStatus) {
            case 'ONLINE': return Colors.connected;
            case 'CONNECTING': return '#FFB300'; // Amber
            default: return Colors.disconnected;
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.leftSection}>
                <View style={styles.logoOuter}>
                    <View style={styles.logoInner} />
                </View>
                <View>
                    <Text style={styles.logoText}>FIRE</Text>
                    <Text style={styles.logoSubText}>PANEL v1.0</Text>
                </View>
            </View>

            <View style={styles.rightSection}>
                <View style={styles.ipContainer}>
                    <Text style={styles.ipLabel}>ADDR</Text>
                    <Text style={styles.ipValue}>{ipAddress}</Text>
                </View>
                <TouchableOpacity
                    style={styles.statusBadge}
                    onPress={() => SocketManager.connect()}
                    activeOpacity={0.7}
                >
                    <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
                    <Text style={[styles.statusText, { color: getStatusColor() }]}>
                        {connectionStatus}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: '5%',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
        backgroundColor: Colors.background,
        marginTop: 10,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoOuter: {
        width: 32,
        height: 32,
        borderRadius: 6,
        borderWidth: 1.5,
        borderColor: Colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        backgroundColor: 'rgba(255, 59, 59, 0.05)',
    },
    logoInner: {
        width: 12,
        height: 12,
        backgroundColor: Colors.accent,
        borderRadius: 2,
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
    },
    logoText: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 1.5,
        lineHeight: 16,
    },
    logoSubText: {
        color: Colors.accent,
        fontSize: 9,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    rightSection: {
        alignItems: 'flex-end',
    },
    ipContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    ipLabel: {
        color: Colors.textSecondary,
        fontSize: 8,
        fontWeight: 'bold',
        marginRight: 4,
        opacity: 0.6,
    },
    ipValue: {
        color: Colors.text,
        fontSize: 11,
        fontFamily: 'monospace',
        letterSpacing: 0.5,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    statusDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
        marginRight: 6,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 3,
    },
    statusText: {
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 1,
    },
});

export default Header;
