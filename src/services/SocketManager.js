import TcpSocket from 'react-native-tcp-socket';
import NetInfo from '@react-native-community/netinfo';
import { Alert } from 'react-native';

class SocketManager {
    constructor() {
        this.client = null;
        this.host = '192.168.4.2';
        this.port = 8080;
        this.isConnected = false;
        this.onMessageCallback = null;
        this.onStatusChangeCallback = null;
        this.reconnectTimeout = null;

        // Listen for network changes - optimized for offline hotspots
        NetInfo.addEventListener(state => {
            // When connected to a WiFi (even without internet), attempt socket connection
            const isWiFi = state.type === 'wifi';
            if (isWiFi && !this.isConnected) {
                console.log('WiFi detected (Hotspot), attempting socket connection...');
                this.connect();
            }
        });
    }

    setCallbacks(onMessage, onStatusChange) {
        this.onMessageCallback = onMessage;
        this.onStatusChangeCallback = onStatusChange;
    }

    updateStatus(status) {
        if (this.onStatusChangeCallback) {
            this.onStatusChangeCallback(status);
        }
    }

    connect(host = this.host, port = this.port) {
        this.host = host;
        this.port = port;

        if (this.client) {
            this.disconnect();
        }

        this.updateStatus('CONNECTING');
        console.log(`Connecting to ESP Hotspot: ${this.host}:${this.port}`);

        try {
            this.client = TcpSocket.createConnection({
                port: this.port,
                host: this.host,
                connectionTimeout: 5000,
            }, () => {
                console.log('TCP Link Established');
                this.isConnected = true;
                this.updateStatus('ONLINE');
                if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);
            });

            this.client.on('data', (data) => {
                const rawData = data.toString();
                // Response Format: [packet]/y or [packet]/n
                const messages = rawData.split('\n').map(m => m.trim()).filter(m => m.length > 0);

                messages.forEach(message => {
                    console.log('ESP Response:', message);
                    this.handleIncomingData(message);
                });
            });

            this.client.on('error', (error) => {
                console.log('TCP Error:', error.message);
                this.handleDisconnect();
            });

            this.client.on('close', () => {
                this.handleDisconnect();
            });
        } catch (e) {
            this.handleDisconnect();
        }
    }

    handleDisconnect() {
        if (this.isConnected) {
            this.isConnected = false;
            this.updateStatus('OFFLINE');
        }

        // Auto-reconnect logic
        if (!this.reconnectTimeout) {
            this.reconnectTimeout = setTimeout(() => {
                this.reconnectTimeout = null;
                if (!this.isConnected) this.connect();
            }, 5000);
        }
    }

    disconnect() {
        if (this.client) {
            this.client.destroy();
            this.client = null;
        }
        this.isConnected = false;
        this.updateStatus('OFFLINE');
        if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);
    }

    sendPacket(message) {
        console.log('Sending Packet to ESP:', message);
        if (!this.client || !this.isConnected) {
            Alert.alert('Link Error', 'Not connected to ESP Hotspot');
            this.connect();
            return false;
        }

        const packet = message.endsWith('\n') ? message : `${message}\n`;
        console.log('Sending Packet to ESP:', packet.trim());

        try {
            this.client.write(packet);
            return true;
        } catch (error) {
            this.updateStatus('OFFLINE');
            return false;
        }
    }

    handleIncomingData(message) {
        if (!this.onMessageCallback) return;

        // Protocol: [packet]/y (Success) or [packet]/n (Failed)
        if (message.includes('/y')) {
            const originalPacket = message.split('/')[0];
            this.onMessageCallback({ type: 'ACK_SUCCESS', packet: originalPacket });
        }
        else if (message.includes('/n')) {
            const originalPacket = message.split('/')[0];
            this.onMessageCallback({ type: 'ACK_FAILED', packet: originalPacket });
        }
        // Fallback for auto-read functionality
        else if (message.startsWith('READ:')) {
            const val = message.split(':')[1];
            this.onMessageCallback({ type: 'READ_DATA', value: val });
        }
    }
}

export default new SocketManager();
