// FIX: Removed self-import of `Subject` which caused a name conflict.

export interface Subject {
  code: string;
  description: string;
  units: number;
  lec: number;
  lab: number;
  preRequisites: string[];
}

export interface Semester {
  name: string;
  subjects: Subject[];
}

export interface YearLevel {
  name: string;
  semesters: Semester[];
}

export interface Curriculum {
  courseId: string;
  courseName: string;
  courseCode: string;
  totalUnits: number;
  years: YearLevel[];
}

export interface StudentGrade {
  [subjectCode: string]: number | null;
}

export enum StudentStatus {
  Enrolled = "Enrolled",
  Evaluated = "Evaluated",
  Graduating = "Graduating",
  NotEnrolled = "Not Enrolled",
  Graduated = "Graduated",
}

export interface EnrollmentDetails {
  schoolYear: string;
  semester: string;
}

export interface Student {
  id: number;
  studentIdNo: string;
  name: string;
  courseId: string;
  yearLevel: number;
  sectionId?: number | null;

  status: StudentStatus;
  grades: StudentGrade;
  enrolledSubjects: string[]; // List of subject codes
  isActive: boolean;
  enrollmentDetails?: EnrollmentDetails | null;
  graduationDetails?: EnrollmentDetails | null;
}

export interface Section {
  id: number;
  name: string;
  courseId: string;
  yearLevel: number;
  capacity: number;
  roomId?: number | null;
  isArchived?: boolean;
}

export interface Room {
  id: number;
  name:string;
  type: 'Lecture' | 'Laboratory' | 'Other';
  capacity: number;
  isArchived?: boolean;
}

export interface ClassSchedule {
  id: number;
  sectionId: number;
  subjectCode: string;
  instructorName: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string; // "HH:MM" 24-hour format
  endTime: string;   // "HH:MM" 24-hour format
  roomId: number;
  schoolYear: string;
  semester: 'First Semester' | 'Second Semester';
}

export enum UserRole {
  ProgramHead = 'Program Head',
  AdminAssistant = 'Admin Assistant',
  Registrar = 'Registrar',
  SuperAdmin = 'Super Admin',
}

export interface User {
  id: number;
  username: string;
  password?: string; // Should be hashed in a real app
  role: UserRole;
  isActive: boolean;
}
