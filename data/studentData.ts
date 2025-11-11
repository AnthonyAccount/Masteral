import { Student, StudentStatus } from '../types';

export const studentData: Omit<Student, 'id'>[] = [
  {
    studentIdNo: '20000-123-456',
    name: 'Alice Johnson',
    courseId: 'BSIT',
    yearLevel: 1,
    status: StudentStatus.Enrolled,
    enrolledSubjects: ['IT101', 'CS101'],
    grades: {},
    enrollmentDetails: {
      schoolYear: '2024-2025',
      semester: 1,
      dateEnrolled: '2024-08-15',
    },
  },
  {
    studentIdNo: '20000-789-012',
    name: 'Bob Williams',
    courseId: 'BSCS',
    yearLevel: 1,
    status: StudentStatus.Enrolled,
    enrolledSubjects: [],
    grades: {},
    enrollmentDetails: {
      schoolYear: '2024-2025',
      semester: 1,
      dateEnrolled: '2024-08-15',
    },
  },
];
