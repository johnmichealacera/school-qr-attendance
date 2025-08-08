import React, { useState, useEffect, useRef } from 'react';
import { Text, View, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Camera } from 'expo-camera';
import { checkAndMarkAttendance, syncOfflineAttendance } from '../services/attendanceService';
import { QR_CODE_PATTERNS, MESSAGES, COLORS } from '../config/constants';

export default function QRScannerAlternative({ onScanSuccess, onScanError }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [offlineCount, setOfflineCount] = useState(0);
  const cameraRef = useRef(null);

  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    getCameraPermissions();
    checkOfflineRecords();
  }, []);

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

  const handleBarCodeScanned = async ({ type, data }) => {
    if (scanned || isProcessing) return;
    
    setScanned(true);
    setIsProcessing(true);
    
    try {
      console.log('Scanned QR Code:', data);
      
      // Validate QR code format using regex pattern
      if (!data || !QR_CODE_PATTERNS.STUDENT_ID.test(data.trim())) {
        Alert.alert('Invalid QR Code', MESSAGES.INVALID_QR);
        onScanError && onScanError(MESSAGES.INVALID_QR);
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
                onScanSuccess && onScanSuccess(result);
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
        onScanError && onScanError(result.message);
      }
    } catch (error) {
      console.error('Error processing QR code:', error);
      Alert.alert('Error', MESSAGES.PROCESSING_ERROR);
      onScanError && onScanError(MESSAGES.PROCESSING_ERROR);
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
          Alert.alert(
            'Sync Complete', 
            `Successfully synced ${result.synced} offline attendance records.`
          );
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

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No access to camera</Text>
        <Text style={styles.errorSubtext}>
          Camera permission is required to scan QR codes.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={styles.camera}
        type={Camera.Constants.Type.back}
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        barCodeScannerSettings={{
          barCodeTypes: ['qr', 'code128', 'code39'],
        }}
      />
      
      <View style={styles.overlay}>
        <View style={styles.scanArea} />
        
        {/* Offline indicator */}
        {isOffline && (
          <View style={styles.offlineIndicator}>
            <Text style={styles.offlineText}>
              📱 {offlineCount} record(s) saved offline
            </Text>
            <TouchableOpacity 
              style={styles.syncButton} 
              onPress={handleSyncOffline}
              disabled={isProcessing}
            >
              <Text style={styles.syncButtonText}>
                {isProcessing ? 'Syncing...' : 'Sync Now'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.bottomContainer}>
          <Text style={styles.instructions}>
            Position the QR code within the frame
          </Text>
          
          {scanned && (
            <TouchableOpacity style={styles.button} onPress={resetScanner}>
              <Text style={styles.buttonText}>
                {isProcessing ? 'Processing...' : 'Scan Again'}
              </Text>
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
    backgroundColor: COLORS.BLACK,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: COLORS.SUCCESS,
    backgroundColor: 'transparent',
    borderRadius: 20,
  },
  offlineIndicator: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 193, 7, 0.9)',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offlineText: {
    color: COLORS.BLACK,
    fontSize: 14,
    fontWeight: '600',
  },
  syncButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  syncButtonText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: 'bold',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  instructions: {
    color: COLORS.WHITE,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingText: {
    color: COLORS.WHITE,
    fontSize: 18,
    textAlign: 'center',
  },
  errorText: {
    color: COLORS.WHITE,
    fontSize: 18,
    textAlign: 'center',
  },
  errorSubtext: {
    color: COLORS.WHITE,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },
});
