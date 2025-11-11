import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { User } from '../../types';

const usersCollectionRef = collection(db, 'users');

export const getUsers = async (): Promise<User[]> => {
  const data = await getDocs(usersCollectionRef);
  return data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as unknown as User));
};

export const updateUser = async (id: string, updatedUser: Partial<User>): Promise<void> => {
  const userDoc = doc(db, "users", id);
  await updateDoc(userDoc, updatedUser);
};

export const addUser = async (newUser: Omit<User, 'id'>): Promise<string> => {
  const docRef = await addDoc(usersCollectionRef, newUser);
  return docRef.id;
};

export const deleteUser = async (id: string): Promise<void> => {
  const userDoc = doc(db, "users", id);
  await deleteDoc(userDoc);
};
