import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { Room } from '../../types';

const roomsCollectionRef = collection(db, 'rooms');

export const getRooms = async (): Promise<Room[]> => {
  const data = await getDocs(roomsCollectionRef);
  return data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as unknown as Room));
};

export const updateRoom = async (id: string, updatedRoom: Partial<Room>): Promise<void> => {
  const roomDoc = doc(db, "rooms", id);
  await updateDoc(roomDoc, updatedRoom);
};

export const addRoom = async (newRoom: Omit<Room, 'id'>): Promise<string> => {
  const docRef = await addDoc(roomsCollectionRef, newRoom);
  return docRef.id;
};

export const deleteRoom = async (id: string): Promise<void> => {
  const roomDoc = doc(db, "rooms", id);
  await deleteDoc(roomDoc);
};

export const archiveRoom = async (id: string): Promise<void> => {
    const roomDoc = doc(db, "rooms", id);
    await updateDoc(roomDoc, { isArchived: true });
};

export const restoreRoom = async (id: string): Promise<void> => {
    const roomDoc = doc(db, "rooms", id);
    await updateDoc(roomDoc, { isArchived: false });
};
