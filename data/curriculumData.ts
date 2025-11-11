import { Curriculum } from '../types';

export const curriculumData: Curriculum[] = [
  {
    courseId: 'BSIT',
    courseName: 'Bachelor of Science in Information Technology',
    years: [
      {
        year: 1,
        semesters: [
          {
            semester: 1,
            subjects: [
              { code: 'IT101', description: 'Introduction to Computing', units: 3 },
              { code: 'CS101', description: 'Computer Programming 1', units: 3 },
            ]
          },
          {
            semester: 2,
            subjects: [
              { code: 'IT102', description: 'Fundamentals of Web Development', units: 3 },
              { code: 'CS102', description: 'Computer Programming 2', units: 3 },
            ]
          }
        ]
      }
    ]
  }
];
