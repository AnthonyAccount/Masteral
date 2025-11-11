import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { Section } from '../../types';

const sectionsCollectionRef = collection(db, 'sections');

export const getSections = async (): Promise<Section[]> => {
  const data = await getDocs(sectionsCollectionRef);
  return data.docs.map((doc) => ({ ...doc.data(), id: doc.id } as unknown as Section));
};

export const updateSection = async (id: string, updatedSection: Partial<Section>): Promise<void> => {
  const sectionDoc = doc(db, "sections", id);
  await updateDoc(sectionDoc, updatedSection);
};

export const addSection = async (newSection: Omit<Section, 'id'>): Promise<string> => {
  const docRef = await addDoc(sectionsCollectionRef, newSection);
  return docRef.id;
};

export const deleteSection = async (id: string): Promise<void> => {
  const sectionDoc = doc(db, "sections", id);
  await deleteDoc(sectionDoc);
};

export const archiveSection = async (id: string): Promise<void> => {
    const sectionDoc = doc(db, "sections", id);
    await updateDoc(sectionDoc, { isArchived: true });
};

export const restoreSection = async (id: string): Promise<void> => {
    const sectionDoc = doc(db, "sections", id);
    await updateDoc(sectionDoc, { isArchived: false });
};
