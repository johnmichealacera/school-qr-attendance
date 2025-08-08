import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  query, 
  where, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';
import { FIREBASE_COLLECTIONS, MESSAGES } from '../config/constants';
import { saveOfflineAttendance, getOfflineAttendance, markOfflineRecordsSynced } from './offlineStorage';

// Check if student exists and mark attendance
export const checkAndMarkAttendance = async (studentId) => {
  try {
    // First, check if the student exists in the students collection
    const studentRef = doc(db, FIREBASE_COLLECTIONS.STUDENTS, studentId);
    const studentDoc = await getDoc(studentRef);

    if (!studentDoc.exists()) {
      return {
        success: false,
        message: MESSAGES.STUDENT_NOT_FOUND,
        studentId
      };
    }

    const studentData = studentDoc.data();
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format

    // Check if attendance already exists for today
    const attendanceRef = collection(db, FIREBASE_COLLECTIONS.ATTENDANCE);
    const q = query(
      attendanceRef,
      where('student_id', '==', studentId),
      where('date', '==', today)
    );

    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      return {
        success: false,
        message: `${studentData.name || studentId} is already marked present today.`,
        studentId,
        studentName: studentData.name
      };
    }

    // Mark attendance for today
    const attendanceData = {
      student_id: studentId,
      student_name: studentData.name || 'Unknown',
      timestamp: serverTimestamp(),
      date: today,
      status: 'present',
      created_at: serverTimestamp()
    };

    // Create a unique document ID for the attendance record
    const attendanceDocRef = doc(collection(db, FIREBASE_COLLECTIONS.ATTENDANCE));
    await setDoc(attendanceDocRef, attendanceData);

    return {
      success: true,
      message: `Attendance marked successfully for ${studentData.name || studentId}`,
      studentId,
      studentName: studentData.name,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error('Error in checkAndMarkAttendance:', error);
    
    // If it's a network error, save to offline storage
    if (error.code === 'unavailable' || error.code === 'permission-denied' || !navigator.onLine) {
      try {
        // Try to save offline
        const offlineData = {
          student_id: studentId,
          student_name: 'Unknown', // We don't have student data offline
          timestamp: new Date().toISOString(),
          date: new Date().toISOString().split('T')[0],
          status: 'present',
          created_at: new Date().toISOString()
        };
        
        const savedOffline = await saveOfflineAttendance(offlineData);
        
        if (savedOffline) {
          return {
            success: true,
            message: `Attendance saved offline for ${studentId}. Will sync when connection is restored.`,
            studentId,
            studentName: 'Unknown',
            timestamp: new Date().toISOString(),
            offline: true
          };
        }
      } catch (offlineError) {
        console.error('Error saving offline:', offlineError);
      }
    }
    
    return {
      success: false,
      message: MESSAGES.PROCESSING_ERROR,
      error: error.message
    };
  }
};

// Sync offline attendance records
export const syncOfflineAttendance = async () => {
  try {
    const offlineRecords = await getOfflineAttendance();
    
    if (offlineRecords.length === 0) {
      return { success: true, synced: 0 };
    }

    const syncedRecords = [];
    
    for (const record of offlineRecords) {
      try {
        // Check if student exists
        const studentRef = doc(db, FIREBASE_COLLECTIONS.STUDENTS, record.student_id);
        const studentDoc = await getDoc(studentRef);
        
        if (!studentDoc.exists()) {
          console.log(`Student ${record.student_id} not found, skipping offline record`);
          continue;
        }

        // Check if attendance already exists for this date
        const attendanceRef = collection(db, FIREBASE_COLLECTIONS.ATTENDANCE);
        const q = query(
          attendanceRef,
          where('student_id', '==', record.student_id),
          where('date', '==', record.date)
        );

        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          console.log(`Attendance already exists for ${record.student_id} on ${record.date}, skipping`);
          continue;
        }

        // Save to Firestore
        const attendanceDocRef = doc(collection(db, FIREBASE_COLLECTIONS.ATTENDANCE));
        await setDoc(attendanceDocRef, {
          ...record,
          timestamp: serverTimestamp(),
          created_at: serverTimestamp(),
          synced_from_offline: true,
          original_offline_timestamp: record.timestamp
        });

        syncedRecords.push(record);
        console.log(`Synced offline attendance for ${record.student_id}`);
        
      } catch (error) {
        console.error(`Error syncing offline record for ${record.student_id}:`, error);
      }
    }

    // Mark synced records as synced
    if (syncedRecords.length > 0) {
      await markOfflineRecordsSynced(syncedRecords);
    }

    return {
      success: true,
      synced: syncedRecords.length,
      total: offlineRecords.length
    };

  } catch (error) {
    console.error('Error syncing offline attendance:', error);
    return {
      success: false,
      message: 'Failed to sync offline attendance',
      error: error.message
    };
  }
};

// Get attendance records for a specific date
export const getAttendanceForDate = async (date) => {
  try {
    const attendanceRef = collection(db, FIREBASE_COLLECTIONS.ATTENDANCE);
    const q = query(attendanceRef, where('date', '==', date));
    const querySnapshot = await getDocs(q);

    const attendanceRecords = [];
    querySnapshot.forEach((doc) => {
      attendanceRecords.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return {
      success: true,
      records: attendanceRecords,
      count: attendanceRecords.length
    };
  } catch (error) {
    console.error('Error getting attendance for date:', error);
    return {
      success: false,
      message: 'Failed to retrieve attendance records.',
      error: error.message
    };
  }
};

// Get all students
export const getAllStudents = async () => {
  try {
    const studentsRef = collection(db, FIREBASE_COLLECTIONS.STUDENTS);
    const querySnapshot = await getDocs(studentsRef);

    const students = [];
    querySnapshot.forEach((doc) => {
      students.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return {
      success: true,
      students
    };
  } catch (error) {
    console.error('Error getting students:', error);
    return {
      success: false,
      message: 'Failed to retrieve students.',
      error: error.message
    };
  }
};
