import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { checkAndMarkAttendance, syncOfflineAttendance } from '../services/attendanceService';
import { QR_CODE_PATTERNS, MESSAGES, COLORS } from '../config/constants';

export default function QRScanner({ onScanSuccess, onScanError }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [offlineCount, setOfflineCount] = useState(0);
  const [facing, setFacing] = useState('back'); // 'front' or 'back'

  useEffect(() => {
    if (permission && permission.granted) {
      checkOfflineRecords();
    }
  }, [permission]);

  const checkOfflineRecords = async () => {
    try {
      const { getOfflineAttendance } = await import('../services/offlineStorage');
      const offlineRecords = await getOfflineAttendance();
      setOfflineCount(offlineRecords.length);
      setIsOffline(offlineRecords.length > 0);
    } catch (error) {
      console.error('Error checking offline records:', error);
    }
  };

  const handleBarCodeScanned = async ({ data }) => {
    if (scanned || isProcessing) return;

    setScanned(true);
    setIsProcessing(true);

    try {
      if (!data || !QR_CODE_PATTERNS.STUDENT_ID.test(data.trim())) {
        Alert.alert('Invalid QR Code', MESSAGES.INVALID_QR);
        onScanError?.(MESSAGES.INVALID_QR);
        return;
      }

      const studentId = data.trim();
      const result = await checkAndMarkAttendance(studentId);

      if (result.success) {
        const message = result.offline
          ? `${result.message}\n\n📱 Offline Mode: Data will sync when connection is restored.`
          : result.message;

        Alert.alert(
          result.offline ? 'Saved Offline' : 'Success',
          message,
          [
            {
              text: 'OK',
              onPress: () => {
                onScanSuccess?.(result);
                if (result.offline) {
                  setOfflineCount(prev => prev + 1);
                  setIsOffline(true);
                }
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message);
        onScanError?.(result.message);
      }
    } catch (error) {
      console.error('Error processing QR code:', error);
      Alert.alert('Error', MESSAGES.PROCESSING_ERROR);
      onScanError?.(MESSAGES.PROCESSING_ERROR);
    } finally {
      setIsProcessing(false);
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setIsProcessing(false);
  };

  const handleSyncOffline = async () => {
    try {
      setIsProcessing(true);
      const result = await syncOfflineAttendance();

      if (result.success) {
        if (result.synced > 0) {
          Alert.alert('Sync Complete', `Successfully synced ${result.synced} offline attendance records.`);
          setOfflineCount(0);
          setIsOffline(false);
        } else {
          Alert.alert('Sync Complete', 'No offline records to sync.');
        }
      } else {
        Alert.alert('Sync Failed', result.message || 'Failed to sync offline records.');
      }
    } catch (error) {
      console.error('Error syncing offline records:', error);
      Alert.alert('Sync Failed', 'Failed to sync offline records.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No access to camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'code128', 'code39'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      <View style={styles.overlay}>
        <View style={styles.scanArea} />

        {isOffline && (
          <View style={styles.offlineIndicator}>
            <Text style={styles.offlineText}>📱 {offlineCount} record(s) saved offline</Text>
            <TouchableOpacity style={styles.syncButton} onPress={handleSyncOffline} disabled={isProcessing}>
              <Text style={styles.syncButtonText}>{isProcessing ? 'Syncing...' : 'Sync Now'}</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.bottomContainer}>
          <Text style={styles.instructions}>Position the QR code within the frame</Text>
          {scanned && (
            <TouchableOpacity style={styles.button} onPress={resetScanner}>
              <Text style={styles.buttonText}>{isProcessing ? 'Processing...' : 'Scan Again'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});
