export type Column = 'now' | 'soon' | 'later';

export interface Task {
  id: string;
  title: string;
  column: Column;
  createdAt: Date;
}

export const COLUMNS: { id: Column; label: string; accentColor: string }[] = [
  { id: 'now', label: 'Now', accentColor: '#E05C3A' },
  { id: 'soon', label: 'Soon', accentColor: '#D4A017' },
  { id: 'later', label: 'Later', accentColor: '#4A7C6F' },
];
