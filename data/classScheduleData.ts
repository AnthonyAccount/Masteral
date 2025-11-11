import { ClassSchedule } from '../types';

export const initialClassScheduleData: Omit<ClassSchedule, 'id'>[] = [
  {
    subjectCode: 'IT101',
    subjectDescription: 'Introduction to Computing',
    day: 'Monday',
    time: '09:00 - 12:00',
    room: 'Room 101',
    instructor: 'Dr. Smith',
    section: 'BSIT-1A',
  },
  {
    subjectCode: 'CS101',
    subjectDescription: 'Computer Programming 1',
    day: 'Tuesday',
    time: '13:00 - 16:00',
    room: 'Room 102',
    instructor: 'Prof. Jones',
    section: 'BSIT-1A',
  },
];
