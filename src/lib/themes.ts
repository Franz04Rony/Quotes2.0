// Theme definitions for the application
export type ThemeName = 'dark' | 'rose-pine' | 'evangelion';

export interface Theme {
  name: ThemeName;
  label: string;
  className: string;
}

export const themes: Theme[] = [
  {
    name: 'dark',
    label: 'Dark',
    className: 'dark',
  },
  {
    name: 'rose-pine',
    label: 'Rose Pine',
    className: 'rose-pine',
  },
  {
    name: 'evangelion',
    label: 'Evangelion',
    className: 'evangelion',
  },
];