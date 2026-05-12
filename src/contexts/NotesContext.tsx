import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

interface NotesContextType {
  notes: Note[];
  addNote: (title: string, content: string) => void;
  updateNote: (id: string, title: string, content: string) => void;
  deleteNote: (id: string) => void;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

// Sample notes data
const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Meeting Notes',
    content: 'Discussed project timeline and deliverables for Q2. Need to follow up with team leads.',
    date: '10 May 2026',
  },
  {
    id: '2',
    title: 'Shopping List',
    content: 'Groceries: Milk, Eggs, Bread, Fruits, Vegetables, Coffee beans',
    date: '11 May 2026',
  },
  {
    id: '3',
    title: 'Book Ideas',
    content: 'Story about a developer who discovers an AI that can predict bugs before they happen.',
    date: '9 May 2026',
  },
  {
    id: '4',
    title: 'Workout Plan',
    content: 'Monday: Chest & Triceps, Tuesday: Back & Biceps, Wednesday: Legs, Thursday: Shoulders',
    date: '8 May 2026',
  },
  {
    id: '5',
    title: 'Travel Itinerary',
    content: 'Day 1: Arrive in Tokyo, check into hotel. Day 2: Visit Senso-ji Temple and Akihabara.',
    date: '7 May 2026',
  },
  {
    id: '6',
    title: 'Recipe: Pasta Carbonara',
    content: 'Ingredients: Spaghetti, eggs, pancetta, parmesan cheese, black pepper. Cook pasta al dente.',
    date: '6 May 2026',
  },
  {
    id: '7',
    title: 'Project Ideas',
    content: 'Build a habit tracker app with streak counting and motivational quotes.',
    date: '5 May 2026',
  },
  {
    id: '8',
    title: 'Birthday Gift Ideas',
    content: 'For Mom: Spa voucher, gardening tools. For Dad: Book collection, golf accessories.',
    date: '4 May 2026',
  },
];

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);

  const formatDate = (date: Date): string => {
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      date: formatDate(new Date()),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const updateNote = (id: string, title: string, content: string) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? { ...note, title, content, date: formatDate(new Date()) }
          : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}
