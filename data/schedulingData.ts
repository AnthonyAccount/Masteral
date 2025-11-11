import { Section, Room } from '../types';

export const initialSectionData: Omit<Section, 'id'>[] = [
  { name: 'BSIT-1A', adviser: 'Dr. Smith', yearLevel: 1, isArchived: false },
  { name: 'BSCS-1A', adviser: 'Prof. Jones', yearLevel: 1, isArchived: false },
];

export const initialRoomData: Omit<Room, 'id'>[] = [
  { name: 'Room 101', capacity: 30, isArchived: false },
  { name: 'Room 102', capacity: 35, isArchived: false },
];
