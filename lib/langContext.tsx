'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import ru from '../messages/ru.json';
import kz from '../messages/kz.json';

type Lang = 'ru' | 'kz';
type Translations = typeof ru;

const translations: Record<Lang, Translations> = { ru, kz };

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  return path.split('.').reduce((acc: unknown, key: string) => {
    if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key];
    return undefined;
  }, obj as unknown) as string ?? path;
}

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: 'ru',
  setLang: () => {},
  t: (key) => key,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru');

  const t = useCallback((key: string): string => {
    return getNestedValue(translations[lang] as unknown as Record<string, unknown>, key);
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
