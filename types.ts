export interface VocabularyItem {
  en: string;
  cz: string;
}

export interface RiddleItem {
  riddle: string;
  options: string[];
  answer: string;
}

export type GameLevel = 1 | 2 | 3;
