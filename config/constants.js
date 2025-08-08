// App constants and configuration

export const APP_CONFIG = {
  APP_NAME: 'QR Attendance Tracker',
  VERSION: '1.0.0',
  SUPPORTED_QR_FORMATS: ['qr', 'code128', 'code39'],
  MAX_RECENT_SCANS: 5,
  ATTENDANCE_STATUS: {
    PRESENT: 'present',
    ABSENT: 'absent',
    LATE: 'late'
  }
};

export const FIREBASE_COLLECTIONS = {
  STUDENTS: 'students',
  ATTENDANCE: 'attendance'
};

export const QR_CODE_PATTERNS = {
  STUDENT_ID: /^S\d{8}$/, // S followed by 8 digits
  STUDENT_ID_PREFIX: 'S'
};

export const MESSAGES = {
  SCAN_SUCCESS: 'Attendance marked successfully',
  STUDENT_NOT_FOUND: 'Student not found in database',
  ALREADY_PRESENT: 'Student is already marked present today',
  INVALID_QR: 'Invalid QR code format',
  NETWORK_ERROR: 'Network error. Please check your connection',
  CAMERA_PERMISSION_DENIED: 'Camera permission is required to scan QR codes',
  PROCESSING_ERROR: 'Failed to process QR code. Please try again.'
};

export const COLORS = {
  PRIMARY: '#007AFF',
  SUCCESS: '#28a745',
  ERROR: '#dc3545',
  WARNING: '#ffc107',
  INFO: '#17a2b8',
  LIGHT_GRAY: '#f8f9fa',
  DARK_GRAY: '#495057',
  WHITE: '#ffffff',
  BLACK: '#000000'
};
