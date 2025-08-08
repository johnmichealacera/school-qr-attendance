import AsyncStorage from '@react-native-async-storage/async-storage';

const OFFLINE_ATTENDANCE_KEY = 'offline_attendance';
const OFFLINE_SCANS_KEY = 'offline_scans';

// Save attendance record to offline storage
export const saveOfflineAttendance = async (attendanceData) => {
  try {
    const existingData = await AsyncStorage.getItem(OFFLINE_ATTENDANCE_KEY);
    const offlineRecords = existingData ? JSON.parse(existingData) : [];
    
    // Add timestamp for when it was saved offline
    const offlineRecord = {
      ...attendanceData,
      savedOfflineAt: new Date().toISOString(),
      synced: false
    };
    
    offlineRecords.push(offlineRecord);
    await AsyncStorage.setItem(OFFLINE_ATTENDANCE_KEY, JSON.stringify(offlineRecords));
    
    console.log('Attendance saved offline:', offlineRecord);
    return true;
  } catch (error) {
    console.error('Error saving offline attendance:', error);
    return false;
  }
};

// Get all offline attendance records
export const getOfflineAttendance = async () => {
  try {
    const data = await AsyncStorage.getItem(OFFLINE_ATTENDANCE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting offline attendance:', error);
    return [];
  }
};

// Mark offline records as synced
export const markOfflineRecordsSynced = async (syncedRecords) => {
  try {
    const existingData = await AsyncStorage.getItem(OFFLINE_ATTENDANCE_KEY);
    const offlineRecords = existingData ? JSON.parse(existingData) : [];
    
    // Remove synced records
    const remainingRecords = offlineRecords.filter(record => 
      !syncedRecords.some(synced => 
        synced.student_id === record.student_id && 
        synced.date === record.date
      )
    );
    
    await AsyncStorage.setItem(OFFLINE_ATTENDANCE_KEY, JSON.stringify(remainingRecords));
    return true;
  } catch (error) {
    console.error('Error marking offline records synced:', error);
    return false;
  }
};

// Save scan to offline storage
export const saveOfflineScan = async (scanData) => {
  try {
    const existingData = await AsyncStorage.getItem(OFFLINE_SCANS_KEY);
    const offlineScans = existingData ? JSON.parse(existingData) : [];
    
    const offlineScan = {
      ...scanData,
      savedOfflineAt: new Date().toISOString(),
      synced: false
    };
    
    offlineScans.push(offlineScan);
    await AsyncStorage.setItem(OFFLINE_SCANS_KEY, JSON.stringify(offlineScans));
    
    return true;
  } catch (error) {
    console.error('Error saving offline scan:', error);
    return false;
  }
};

// Get offline scans
export const getOfflineScans = async () => {
  try {
    const data = await AsyncStorage.getItem(OFFLINE_SCANS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting offline scans:', error);
    return [];
  }
};

// Clear offline data (for testing or cleanup)
export const clearOfflineData = async () => {
  try {
    await AsyncStorage.removeItem(OFFLINE_ATTENDANCE_KEY);
    await AsyncStorage.removeItem(OFFLINE_SCANS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing offline data:', error);
    return false;
  }
};
