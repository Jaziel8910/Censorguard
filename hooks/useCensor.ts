
import { useState, useCallback } from 'react';
import type { CensorSettings, CensorResult } from '../types';
import { CensorshipLevel, CensorshipStyle } from '../types';
import { censorText } from '../services/censorService';

export const useCensor = (onComplete: (result: CensorResult) => void) => {
  const [settings, setSettings] = useState<CensorSettings>({
    level: CensorshipLevel.Contextual,
    style: CensorshipStyle.Asterisk,
    blacklist: [],
    customWords: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSettings = useCallback((newSettings: Partial<CensorSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const processFile = useCallback(async (file: File) => {
    if (!file) {
        setError('Por favor, selecciona un archivo.');
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const text = await file.text();
      const result = censorText(text, settings, file.name);
      onComplete(result);
    } catch (e) {
      setError('No se pudo leer el archivo. Asegúrate de que sea un archivo de texto plano.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [settings, onComplete]);

  return { settings, updateSettings, processFile, isLoading, error };
};
