import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { ClassSchedule } from '../../types';

const schedulesCollectionRef = collection(db, 'schedules');

export const getSchedules = async (): Promise<ClassSchedule[]> => {
  const data = await getDocs(schedulesCollectionRef);
  return data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as unknown as ClassSchedule));
};

export const updateSchedule = async (id: string, updatedSchedule: Partial<ClassSchedule>): Promise<void> => {
  const scheduleDoc = doc(db, "schedules", id);
  await updateDoc(scheduleDoc, updatedSchedule);
};

export const addSchedule = async (newSchedule: Omit<ClassSchedule, 'id'>): Promise<string> => {
  const docRef = await addDoc(schedulesCollectionRef, newSchedule);
  return docRef.id;
};

export const deleteSchedule = async (id: string): Promise<void> => {
  const scheduleDoc = doc(db, "schedules", id);
  await deleteDoc(scheduleDoc);
};
