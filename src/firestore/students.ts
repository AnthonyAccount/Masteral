import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { Student } from '../../types';

const studentsCollectionRef = collection(db, 'students');

export const getStudents = async (): Promise<Student[]> => {
  const data = await getDocs(studentsCollectionGRef);
  return data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as unknown as Student));
};

export const updateStudent = async (id: string, updatedStudent: Partial<Student>): Promise<void> => {
  const studentDoc = doc(db, "students", id);
  await updateDoc(studentDoc, updatedStudent);
};

export const addStudent = async (newStudent: Omit<Student, 'id'>): Promise<string> => {
  const docRef = await addDoc(studentsCollectionRef, newStudent);
  return docRef.id;
};

export const deleteStudent = async (id: string): Promise<void> => {
  const studentDoc = doc(db, "students", id);
  await deleteDoc(studentDoc);
};
