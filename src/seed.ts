import { addDoc, collection } from 'firebase/firestore';
import { db } from './firebase-config';
import { studentData } from '../data/studentData';
import { initialUserData } from '../data/userData';
import { initialSectionData, initialRoomData } from '../data/schedulingData';
import { initialClassScheduleData } from '../data/classScheduleData';

const seedDatabase = async () => {
  try {
    // Seed students
    const studentPromises = studentData.map(student => addDoc(collection(db, 'students'), student));
    await Promise.all(studentPromises);
    console.log('Successfully seeded students!');

    // Seed users
    const userPromises = initialUserData.map(user => addDoc(collection(db, 'users'), user));
    await Promise.all(userPromises);
    console.log('Successfully seeded users!');

    // Seed sections
    const sectionPromises = initialSectionData.map(section => addDoc(collection(db, 'sections'), section));
    await Promise.all(sectionPromises);
    console.log('Successfully seeded sections!');

    // Seed rooms
    const roomPromises = initialRoomData.map(room => addDoc(collection(db, 'rooms'), room));
    await Promise.all(roomPromises);
    console.log('Successfully seeded rooms!');

    // Seed schedules
    const schedulePromises = initialClassScheduleData.map(schedule => addDoc(collection(db, 'schedules'), schedule));
    await Promise.all(schedulePromises);
    console.log('Successfully seeded schedules!');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedDatabase();
