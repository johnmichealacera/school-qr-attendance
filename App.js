import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Alert, SafeAreaView, TouchableOpacity } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import QRScanner from './components/QRScanner';
import StatusBar from './components/StatusBar';

export default function App() {
  const [recentScans, setRecentScans] = useState([]);
  const [isOffline, setIsOffline] = useState(false);
  const [offlineCount, setOfflineCount] = useState(0);

  useEffect(() => {
    // Check for offline records on app start
    checkOfflineRecords();
  }, []);

  const checkOfflineRecords = async () => {
    try {
      const { getOfflineAttendance } = await import('./services/offlineStorage');
      const offlineRecords = await getOfflineAttendance();
      setOfflineCount(offlineRecords.length);
      setIsOffline(offlineRecords.length > 0);
    } catch (error) {
      console.error('Error checking offline records:', error);
    }
  };

  const handleScanSuccess = (result) => {
    const newScan = {
      id: Date.now(),
      studentId: result.studentId,
      studentName: result.studentName,
      timestamp: result.timestamp,
      status: 'success',
      offline: result.offline || false
    };
    
    setRecentScans(prev => [newScan, ...prev.slice(0, 4)]); // Keep only last 5 scans
    
    // Update offline status if scan was saved offline
    if (result.offline) {
      setIsOffline(true);
      setOfflineCount(prev => prev + 1);
    }
  };

  const handleScanError = (error) => {
    const newScan = {
      id: Date.now(),
      error: error,
      timestamp: new Date().toISOString(),
      status: 'error'
    };
    
    setRecentScans(prev => [newScan, ...prev.slice(0, 4)]);
  };

  const handleSyncOffline = async () => {
    try {
      const { syncOfflineAttendance } = await import('./services/attendanceService');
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
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="auto" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>QR Attendance Tracker</Text>
        <Text style={styles.subtitle}>Scan student QR codes to mark attendance</Text>
        
        {/* Offline indicator in header */}
        {isOffline && (
          <View style={styles.offlineHeader}>
            <Text style={styles.offlineHeaderText}>
              📱 {offlineCount} record(s) saved offline
            </Text>
            <TouchableOpacity 
              style={styles.syncHeaderButton} 
              onPress={handleSyncOffline}
            >
              <Text style={styles.syncHeaderButtonText}>Sync</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Status Bar */}
      <StatusBar />

      {/* QR Scanner */}
      <View style={styles.scannerContainer}>
        <QRScanner 
          onScanSuccess={handleScanSuccess}
          onScanError={handleScanError}
        />
      </View>

      {/* Recent Activity */}
      {recentScans.length > 0 && (
        <View style={styles.recentContainer}>
          <Text style={styles.recentTitle}>Recent Activity</Text>
          {recentScans.map((scan) => (
            <View key={scan.id} style={styles.scanItem}>
              <Text style={styles.scanTime}>
                {new Date(scan.timestamp).toLocaleTimeString()}
              </Text>
              {scan.status === 'success' ? (
                <View style={styles.scanSuccessContainer}>
                  <Text style={[styles.scanSuccess, scan.offline && styles.scanOffline]}>
                    ✓ {scan.studentName || scan.studentId} - Present
                    {scan.offline && ' (Offline)'}
                  </Text>
                </View>
              ) : (
                <Text style={styles.scanError}>
                  ✗ {scan.error}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  offlineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 193, 7, 0.9)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
    minWidth: 200,
  },
  offlineHeaderText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '600',
  },
  syncHeaderButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  syncHeaderButtonText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scannerContainer: {
    flex: 1,
  },
  recentContainer: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 10,
  },
  scanItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  scanTime: {
    fontSize: 12,
    color: '#6c757d',
  },
  scanSuccessContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  scanSuccess: {
    fontSize: 14,
    color: '#28a745',
    fontWeight: '500',
  },
  scanOffline: {
    color: '#ffc107',
  },
  scanError: {
    fontSize: 14,
    color: '#dc3545',
    fontWeight: '500',
  },
});
